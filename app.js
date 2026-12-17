const $ = id => document.getElementById(id);
const rs = n => "Rs " + n.toLocaleString("en-PK");
const esc = s => String(s).replace(/[&<>"]/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
const find = id => PRODUCTS.find(p => p.id === id && p.available);
const art = p => `<div class="art ${p.art}" style="${p.colors}">${p.image ? `<img src="${esc(p.image)}" alt="${esc(p.name)}" loading="lazy">` : ""}</div>`;
const waLink = text => `https://wa.me/${STORE.whatsapp}?text=${encodeURIComponent(text)}`;
let cart = {};
try { cart = JSON.parse(localStorage.getItem("alwaan-cart")) || {}; } catch {}

function render(cat = "All") {
  $("tabs").innerHTML = ["All","Cakes","Sweets","Bakery","Desserts"].map(c =>
    `<button class="btn" data-cat="${c}" aria-pressed="${c === cat}">${c}</button>`).join("");
  $("grid").innerHTML = PRODUCTS.filter(p => p.available && (cat === "All" || p.category === cat)).map(p =>
    `<article class="item">${art(p)}<h3>${esc(p.name)}</h3><p>${esc(p.description)}</p>
     <strong>${rs(p.price)} / ${esc(p.unit)}</strong><button class="btn gold" data-add="${p.id}">Add to cart</button></article>`).join("");
}
const items = () => Object.entries(cart).filter(([id]) => find(id)).map(([id,qty]) => ({...find(id), qty}));
const subtotal = () => items().reduce((s,i) => s + i.price * i.qty, 0);

function update() {
  try { localStorage.setItem("alwaan-cart", JSON.stringify(cart)); } catch {}
  const list = items();
  $("count").textContent = list.reduce((s,i) => s + i.qty, 0);
  $("lines").innerHTML = list.map(i => `<li><span>${esc(i.name)}<br>${rs(i.price * i.qty)}</span><span>
    <button class="btn" data-id="${i.id}" data-step="-1" aria-label="Remove one">−</button> ${i.qty}
    <button class="btn" data-id="${i.id}" data-step="1" aria-label="Add one">+</button></span></li>`).join("")
    || "<li>Your cart is empty. Add something sweet from the shop.</li>";
  $("total").textContent = list.length ? `Delivery ${rs(STORE.deliveryFee)} · Total ${rs(subtotal() + STORE.deliveryFee)}` : "";
  $("checkout").hidden = !list.length;
  $("result").innerHTML = "";
}
const change = (id,step) => { cart[id] = Math.min(50, (cart[id] || 0) + step); if (cart[id] < 1) delete cart[id]; update(); };

document.addEventListener("click", e => {
  const b = e.target.closest("button"); if (!b) return;
  const {cat, add, id, step} = b.dataset;
  if (cat) render(cat);
  if (add) { change(add, 1); b.textContent = "Added"; setTimeout(() => b.textContent = "Add to cart", 900); }
  if (id) change(id, +step);
});
$("openCart").onclick = () => $("cart").showModal();
$("closeCart").onclick = () => $("cart").close();
$("checkout").oninput = () => $("result").innerHTML = "";

$("checkout").onsubmit = async e => {
  e.preventDefault();
  const d = Object.fromEntries(new FormData(e.target));
  if (d.payment === "online") {
    try {
      // Send ids and quantities only: the server must calculate the amount.
      const r = await fetch(STORE.paymentEndpoint, {method:"POST", headers:{"Content-Type":"application/json"},
        body: JSON.stringify({customer:d, items: items().map(({id,qty}) => ({id,qty}))})});
      if (!r.ok) throw 0;
      location.href = (await r.json()).checkoutUrl;
    } catch { $("result").textContent = "Online payment didn’t start. Choose cash on delivery or try again."; }
    return;
  }
  const msg = ["New order for Alwaan", ...items().map(i => `${i.qty} x ${i.name} (${i.unit}) = ${rs(i.price*i.qty)}`),
    `Delivery: ${rs(STORE.deliveryFee)}`, `Total: ${rs(subtotal()+STORE.deliveryFee)}`, "",
    `Name: ${d.name}`, `Phone: ${d.phone}`, `Address: ${d.address}`, `Details: ${d.notes || "-"}`, "Payment: Cash on delivery"].join("\n");
  $("result").innerHTML = `<a class="btn gold" target="_blank" rel="noopener" href="${esc(waLink(msg))}">Send order on WhatsApp</a>`;
};

$("box").innerHTML = [2,4,3,4,3,2,3,2,4].map((n,i) =>
  art({...PRODUCTS[n], image:""}).replace('style="', `style="animation-delay:${i*80}ms;`)).join("");
for (const k of ["address","phone","hours"]) $(k).textContent = STORE[k];
$("wa").href = waLink("Assalam o alaikum, I have a question.");
$("bulk").href = waLink("Assalam o alaikum, I want to place a bulk order.");
if (!STORE.paymentEndpoint) { $("online").disabled = true; $("online").textContent = "Pay online (coming soon)"; }
render(); update();
