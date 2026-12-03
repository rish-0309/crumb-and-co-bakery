const menu = [
  { name: "Sourdough Loaf",   type: "bread",  price: 120, emoji: "🍞" },
  { name: "Garlic Bread",     type: "bread",  price: 80,  emoji: "🥖" },
  { name: "Chocolate Cake",   type: "cake",   price: 450, emoji: "🍰" },
  { name: "Red Velvet Cake",  type: "cake",   price: 520, emoji: "🎂" },
  { name: "Butter Croissant", type: "pastry", price: 90,  emoji: "🥐" },
  { name: "Blueberry Muffin", type: "pastry", price: 70,  emoji: "🧁" }
];

let cartCount = 0;   
const menuGrid  = document.getElementById("menuGrid");
const filter    = document.getElementById("filter");
const cartBadge = document.getElementById("cartCount");

function showMenu(items) {
  menuGrid.innerHTML = "";                 
  items.forEach(function (item) {          
    const card = document.createElement("div");
    card.className = "card";
    card.innerHTML = `
      <div class="emoji">${item.emoji}</div>
      <h3>${item.name}</h3>
      <p class="price">₹${item.price}</p>
      <button class="btn">Add to cart</button>`;
    card.querySelector("button").addEventListener("click", function () {
      cartCount++;
      cartBadge.textContent = cartCount;
    });
    menuGrid.appendChild(card);            // add card to page
  });
}

filter.addEventListener("change", function () {
  const choice = filter.value;
  if (choice === "all") {
    showMenu(menu);
  } else {
    showMenu(menu.filter(item => item.type === choice));  
  }
});

const themeBtn = document.getElementById("themeBtn");
if (localStorage.getItem("theme") === "dark") {
  document.body.classList.add("dark");
}
themeBtn.addEventListener("click", function () {
  document.body.classList.toggle("dark");  
  const mode = document.body.classList.contains("dark") ? "dark" : "light";
  localStorage.setItem("theme", mode);
});

const form    = document.getElementById("orderForm");
const formMsg = document.getElementById("formMsg");

form.addEventListener("submit", function (e) {
  e.preventDefault();                      
  const name  = document.getElementById("name");
  const email = document.getElementById("email");
  const phone = document.getElementById("phone");
  let errors = [];

  if (name.value.trim() === "") errors.push("Name is required");
  if (!/^\S+@\S+\.\S+$/.test(email.value)) errors.push("Enter a valid email");
  if (!/^[0-9]{10}$/.test(phone.value)) errors.push("Phone must be 10 digits");

  name.classList.toggle("error", name.value.trim() === "");
  email.classList.toggle("error", !/^\S+@\S+\.\S+$/.test(email.value));
  phone.classList.toggle("error", !/^[0-9]{10}$/.test(phone.value));

  if (errors.length > 0) {
    formMsg.style.color = "red";           
    formMsg.textContent = errors.join(" | ");
  } else {
    formMsg.style.color = "green";
    formMsg.textContent = `Thank you, ${name.value}! We will contact you soon.`;
    form.reset();
  }
});

document.getElementById("year").textContent = new Date().getFullYear();

showMenu(menu);