
// ===== EDIT YOUR STORE DETAILS HERE =====
const STORE = { name: "Fresh Basket Grocery", whatsapp: "923322249188", info: "Your shop address here. Open daily, 8am to 11pm." };
// [picture, name, pack size, price in Rs, category]
const ITEMS = [
 ["🌾","Wheat atta","5 kg",750,"Staples"],["🍚","Basmati rice","1 kg",380,"Staples"],["🫘","Daal chana","1 kg",320,"Staples"],["🛢️","Cooking oil","1 litre",560,"Staples"],
 ["🥛","Fresh milk","1 litre",220,"Dairy"],["🥚","Eggs","1 dozen",330,"Dairy"],
 ["🧅","Onions","1 kg",120,"Fruit and veg"],["🍅","Tomatoes","1 kg",150,"Fruit and veg"],["🥔","Potatoes","1 kg",90,"Fruit and veg"],["🍌","Bananas","1 dozen",180,"Fruit and veg"],
 ["🍵","Tea","450 g",900,"Drinks and snacks"],["🍪","Biscuits","family pack",150,"Drinks and snacks"]
];
// ========================================
const $ = s => document.querySelector(s);
let cat = "All", cart = {};
try { cart = JSON.parse(localStorage.getItem("cart")) || {}; } catch (e) {}
const rs = n => "Rs " + n.toLocaleString("en-PK");
const sum = () => Object.entries(cart).reduce((t, [i, q]) => t + ITEMS[i][3] * q, 0);
function grid() {
  const q = $("#q").value.trim().toLowerCase();
  $("#grid").innerHTML = ITEMS.map((p, i) => (cat === "All" || p[4] === cat) && p[1].toLowerCase().includes(q) ?
    `<li><div class="pic" aria-hidden="true">${p[0]}</div><div class="tag">${rs(p[3])}</div><div><b>${p[1]}</b><br>${p[2]}</div><button data-add="${i}">Add to basket</button></li>` : "").join("") || "<li>No items found. Try another word.</li>";
}
function basket() {
  const e = Object.entries(cart);
  $("#lines").innerHTML = e.map(([i, q]) => `<li><span>${ITEMS[i][1]} × ${q}</span><b>${rs(ITEMS[i][3] * q)}</b><button data-less="${i}" aria-label="Remove one">−</button><button data-add="${i}" aria-label="Add one">+</button></li>`).join("") || "<li>Your basket is empty. Add an item above.</li>";
  $("#total").textContent = `${e.reduce((t, x) => t + x[1], 0)} items, ${rs(sum())}`;
  $("#fallback").hidden = true;
  try { localStorage.setItem("cart", JSON.stringify(cart)); } catch (e) {}
}
document.querySelectorAll("[data-name]").forEach(el => el.textContent = STORE.name);
$("#info").textContent = STORE.info;
$("#cats").innerHTML = ["All", ...new Set(ITEMS.map(p => p[4]))].map(c => `<button data-cat="${c}" aria-pressed="${c === cat}">${c}</button>`).join("");
document.addEventListener("click", ev => {
  const d = ev.target.dataset;
  if (d.add) { cart[d.add] = (cart[d.add] || 0) + 1; basket(); }
  if (d.less) { if (--cart[d.less] < 1) delete cart[d.less]; basket(); }
  if (d.cat) { cat = d.cat; document.querySelectorAll("[data-cat]").forEach(b => b.setAttribute("aria-pressed", b.dataset.cat === cat)); grid(); }
});
$("#q").addEventListener("input", grid);
$("#order").addEventListener("submit", ev => {
  ev.preventDefault();
  const who = $("#who").value.trim(), addr = $("#addr").value.trim();
  const bad = !Object.keys(cart).length ? "Add at least one item first." : !who || !addr ? "Enter your name and delivery address." : "";
  $("#msg").textContent = bad;
  if (bad) return;
  const text = `New order\n${Object.entries(cart).map(([i, q]) => `${q} x ${ITEMS[i][1]} (${ITEMS[i][2]})`).join("\n")}\nTotal: ${rs(sum())}\nName: ${who}\nAddress: ${addr}`;
  const a = $("#fallback");
  a.href = `https://wa.me/${STORE.whatsapp}?text=${encodeURIComponent(text)}`;
  a.hidden = false;
  a.click();
});
grid(); basket();