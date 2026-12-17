// Edit this file to manage the shop. Prices are SAMPLES in PKR.
const STORE = {
  whatsapp: "",   // e.g. "923001234567"
  phone: "Add shop phone number",
  address: "Add shop address",
  hours: "Add opening hours",
  deliveryFee: 250,
  paymentEndpoint: "" // your server URL that creates a gateway checkout session
};
// id must stay unique. image: e.g. "images/gulab-jamun.jpg" (blank = illustration)
const P = (id,name,category,price,unit,art,description,colors="") =>
  ({id,name,category,price,unit,art,description,colors,image:"",available:true});
const PRODUCTS = [
  P("choc-cake","Chocolate fudge cake","Cakes",2200,"2 lb","cake","Dark sponge layered with thick fudge.","--a:#4a2416;--b:#7a4128"),
  P("pineapple-cake","Fresh cream pineapple cake","Cakes",1900,"2 lb","cake","Light sponge, fresh cream and pineapple.","--a:#f2c94c;--b:#e3b86b"),
  P("gulab-jamun","Gulab jamun","Sweets",1200,"1 kg","ladoo","Soft khoya dumplings soaked in syrup.","--a:#9a4a20;--b:#4d1d0c"),
  P("motichoor","Motichoor ladoo","Sweets",1300,"1 kg","ladoo","Tiny gram-flour pearls bound with ghee.","--a:#ffb938;--b:#d96f0e"),
  P("pista-barfi","Pista barfi","Sweets",1800,"1 kg","barfi","Milk fudge with pistachio and silver-leaf finish."),
  P("rusk","Cake rusk","Bakery",550,"500 g","bun","Twice-baked and crisp, made for chai."),
  P("cream-buns","Cream buns","Bakery",360,"6 pieces","bun","Soft buns filled with sweet cream."),
  P("trifle","Fruit trifle","Desserts",850,"bowl","cup","Custard, sponge, jelly and fruit."),
  P("choc-mousse","Chocolate mousse cup","Desserts",320,"cup","cup","Airy cocoa mousse topped with cream.")
];
