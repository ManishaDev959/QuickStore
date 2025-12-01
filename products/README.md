Products React App

A modern, responsive e-commerce demo application built with React, TailwindCSS, and Context API.
The app includes a login page, product listing, product details, cart functionality, and a checkout page with mock data.

Table of Contents
Features
Tech Stack & Libraries
Project Structure
Setup Instructions
Usage
Approach & Explanation

Features--

Login / Logout: Validates email and password format; stores user session in Context API.
Product List Page: Displays products with image, name, short description, price.
Product Details Page: Shows product image, full description, price, and Add to Cart button.
Cart Page: Displays added products with quantity selector, per-item total, grand total, and remove item option.
Checkout Page: Displays a success message after placing the order.
Responsive UI: Optimized for mobile and desktop using TailwindCSS.
LocalStorage: Persists cart and user session.


Tech Stack & Libraries--

React (Functional Components + Hooks)
React Router v6 (Client-side routing)
TailwindCSS (Responsive UI styling)
Context API + useReducer (State management for user login)
Local JSON files (products.json) as mock backend


products-react-app/
│
├─ public/
│   ├─ images/          # Product images
│
├─ src/
│   ├─ components/      # Reusable components (Navbar, etc.)
│   ├─ context/         # Context API & Reducer for login
│   ├─ mock/            # Mock JSON data (products.json)
│   ├─ pages/           # Pages (Login, Products, ProductDetails, Cart, Checkout)
│   ├─ App.js           # Main component with Routes
│   ├─ index.js         # Entry point
│   └─ tailwind.css     # Tailwind configuration
│
├─ package.json
└─ README.md




Setup Instructions

Clone the repository

git clone https://github.com/ManishaDev959/QuickStore
cd QuickStore

Install dependencies
Make sure you have Node.js 16+ installed.
npm install


Start the development server
npm start


The app will run at http://localhost:3000
.

Tailwind Setup (already included)

Tailwind CSS configured in tailwind.config.js

index.css imports Tailwind directives (@tailwind base; @tailwind components; @tailwind utilities;)

Add product images

Download product images and place them in public/images/ matching the filenames in products.json.

Usage
Login: Enter a valid email and password. Password must contain:
Min 8 characters
Uppercase & lowercase letters
Numbers
Special character

Product List: Browse products and click on a product to see details.
Add to Cart: From ProductDetails page, click “Add to Cart”.
Cart: Adjust quantity, remove items, see grand total.

Checkout: Complete purchase to see success message.

Navbar: Shows logged-in user and login/logout button.

Approach & Explanation

State Management:

Used Context API with useReducer for login/logout state.
Cart is persisted using LocalStorage, keeping the project simple without Redux.

Routing:
React Router v6 for navigation between pages (/, /products, /products/:id, /cart, /checkout).

UI & Responsiveness--
TailwindCSS for fast, responsive design.

Login page, ProductDetails, Cart, and Checkout are fully responsive.

Used flex, grid, gap, and max-w utilities for clean layouts.

Mock Data--

Products are loaded from mock/products.json for simplicity.

Images are stored in public/images/ and referenced in the JSON.

Validation & UX--

Login form includes real-time validation.
Add to Cart and Checkout provide clear visual feedback.
Buttons and cards are styled compactly, similar to Myntra / modern e-commerce UI.

Future Improvements--
Integrate a real backend API for products and authentication.
Use Redux for cart state management if the app grows larger.
Add search, filters, and pagination for product list.
Add user order history and profile page.
Add animations and transitions for a better UX.

