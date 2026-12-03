# crumb-and-co-bakery
Responsive bakery website using HTML, CSS, JavaScript, Bootstrap and React. Web Technology mini project.
# 🥐 Crumb & Co. – Startup Bakery Website

A responsive single-page website for a fictional startup bakery, built as a **CS1309 Web Technology** mini project at RV University, Bengaluru.

The project was built in two stages:

1. **Version 1:** plain HTML, CSS and JavaScript (`bakery/`)
2. **Version 2:** the same website rebuilt with **Bootstrap 5** and **React 18** (`bakery-v2/`)

> **Live demo:** `https://YOUR-USERNAME.github.io/YOUR-REPO-NAME/bakery-v2/` *(replace after enabling GitHub Pages)*

---

## 📸 Screenshots

| Home | Menu |
|---|---|
| ![Home](screenshots/home.png) | ![Menu](screenshots/menu.png) |

| Cart panel | Dark mode | Mobile |
|---|---|---|
| ![Cart](screenshots/cart.png) | ![Dark mode](screenshots/dark.png) | ![Mobile](screenshots/mobile.png) |

*(Add your own screenshots to a `screenshots/` folder with these file names.)*

---

## ✨ Features

- **Sticky navigation bar** with smooth scrolling and a hamburger menu on phones
- **Hero banner** with a call-to-action button
- **Dynamic menu** created from an array of products using reusable React components
- **Category filter** (All, Bread, Cakes, Pastries) using React state
- **Shopping cart** with add, increase, decrease and remove, plus a running total, shown in a slide-in panel
- **Dark mode** that is remembered between visits using `localStorage`
- **About** and **Opening Hours** sections
- **Custom order form** with validation (name, e-mail and 10-digit phone) and clear error messages
- **Fully responsive** layout for phones, tablets and desktops

---

## 🛠️ Technologies Used

| Technology | Purpose |
|---|---|
| HTML5 | Semantic page structure |
| CSS3 | Brand colours, hero gradient, animations |
| JavaScript (ES6) | Arrow functions, destructuring, spread operator, array methods |
| [Bootstrap 5.3](https://getbootstrap.com/) | Grid, navbar, cards, offcanvas, forms, alerts, tables, colour modes |
| [React 18](https://react.dev/) | Components, props, state (`useState`), effects (`useEffect`) |
| Babel Standalone | Converts JSX to JavaScript in the browser |
| localStorage | Remembering the theme |

Bootstrap, React, ReactDOM and Babel are loaded from CDNs, so **no installation or build step is needed**.

---

## 🚀 How to Run

1. Download or clone the repository:
   ```bash
   git clone https://github.com/YOUR-USERNAME/YOUR-REPO-NAME.git
   ```
2. Open the `bakery-v2` folder.
3. Double-click `index.html` to open it in a browser (an **internet connection is required** the first time, because the libraries load from CDNs).

For a smoother experience, open the folder in **VS Code** and use the **Live Server** extension.

---

## 📁 Project Structure

```
├── bakery/                 # Version 1: HTML + CSS + JavaScript
│   ├── index.html
│   ├── style.css
│   └── script.js
├── bakery-v2/              # Version 2: Bootstrap + React
│   ├── index.html          # Page structure, React components and custom CSS
│   └── style.css           # Copy of the custom CSS
├── screenshots/            # Images used in this README
└── README.md
```

---

## 🧩 React Components

| Component | Role |
|---|---|
| `App` | Root component; holds the cart and theme state and passes them down as props |
| `Navbar` | Brand, menu links, theme button and cart button with item count |
| `Hero` | Banner with headline and Order Now button |
| `Menu` | Filter dropdown and the grid of products |
| `MenuItem` | One reusable product card |
| `CartPanel` | Slide-in cart with quantities and total |
| `About` | Story of the bakery and baking steps |
| `Hours` | Opening hours table |
| `ContactForm` | Controlled order form with validation |

---

## 📚 Concepts Demonstrated

- **HTML:** semantic tags, lists, tables, forms and input types
- **CSS:** variables, box model, Flexbox, Grid, sticky positioning, transitions, `@keyframes`, media queries
- **JavaScript:** arrays of objects, DOM manipulation, events, regular expressions, `localStorage`
- **Bootstrap:** 12-column grid and breakpoints, navbar, cards, offcanvas, form validation styles, utility classes, colour modes
- **React:** JSX, components, props, state, `useEffect`, list rendering with `map()`, conditional rendering, controlled inputs, lifting state up

---

## ⚠️ Limitations

- No back end: the order form is validated but **not stored or sent** anywhere
- The cart lives in browser memory and **resets when the page is refreshed**
- Product pictures are emojis instead of photographs
- React and Babel run in the browser (fine for learning; a production site would use Vite)

---

## 🔮 Future Enhancements

- Checkout page and online payments
- Saving the cart in `localStorage`
- Full React project with Vite and React Router
- Back end and database (Node.js and MongoDB) to store orders
- Real product photographs and a Google Maps location

---

## 👩‍💻 Team

B.Tech – I Semester, RV University, Bengaluru

- Rishika U
- Likitha S Poornashree
- Varsha B A
- Raziya K D

**Guide:** Dr. Anusha M S

---

## 📄 License

This project was created for educational purposes as a university mini project.
