# Medicare - Online Pharmacy Store

## 1. Project Overview

Medicare is a frontend-based Online Pharmacy Store developed using React.js. It provides users with a platform to explore healthcare products, search and filter products, manage shopping carts, maintain wishlists, place orders, and view delivery tracking details.

The main objective of this project is to develop an online pharmacy application with a user-friendly interface while implementing React concepts such as components, hooks, state management, routing, and localStorage.

## 2. Technologies Used

1. React.js
2. JavaScript (ES6+)
3. HTML5
4. CSS3
5. React Router DOM
6. Browser localStorage
7. Vite

## 3. Features

### 3.1 User Registration

1. Registration form with name, email, phone number, and password.
2. Confirm password validation.
3. Navigation to the login page.

### 3.2 User Login and Logout

1. Login page with email and password fields.
2. Password visibility option.
3. Logout functionality.

### 3.3 Home Page

1. Medicare branding and navigation bar.
2. Healthcare-themed hero section.
3. Shop Now option.
4. Product search functionality.
5. Product categories.
6. Featured products.
7. Special offers section.
8. Why Choose Medicare section.

### 3.4 Products Page

1. Display healthcare products with images and prices.
2. Search products by name.
3. Filter products by category.
4. View individual product details.
5. Add products to cart.
6. Add products to wishlist.

### 3.5 Product Details

1. Display individual product information.
2. Show product name, image, price, and description.
3. Select product quantity.
4. Add selected products to cart.

### 3.6 Shopping Cart

1. Display selected products.
2. Increase or decrease product quantity.
3. Remove products from cart.
4. Calculate subtotal.
5. Calculate delivery charges.
6. Display final order amount.
7. Proceed to checkout.

### 3.7 Wishlist

1. Add products to wishlist.
2. View saved products.
3. Remove products from wishlist.
4. Move wishlist products to cart.

### 3.8 Checkout

1. Enter customer details.
2. Provide delivery address, city, phone number, and pincode.
3. Select payment method.
4. Validate required fields.
5. Calculate total amount.
6. Place an order.

### 3.9 Order Confirmation

1. Display successful order placement.
2. Generate a demo order ID.
3. Display order details.
4. Show purchased products and total amount.
5. Navigate to shopping or delivery tracking.

### 3.10 Delivery Tracking

1. Display order tracking information.
2. Show delivery stages.
3. Order Placed.
4. Order Confirmed.
5. Shipped.
6. Out for Delivery.
7. Delivered.

### 3.11 User Profile

1. Display user profile information.
2. Navigate to My Orders.
3. Access wishlist and cart.
4. Logout functionality.

### 3.12 My Orders

1. Display the latest order details.
2. Show order ID and order date.
3. Display order status.
4. Show purchased products and total amount.
5. Track the order.

## 4. React Concepts Implemented

1. Functional Components.
2. JSX.
3. Props.
4. useState Hook.
5. useEffect Hook.
6. React Router DOM.
7. useNavigate Hook.
8. useParams Hook.
9. Conditional Rendering.
10. List Rendering using map().
11. Event Handling.
12. Array Methods such as map(), filter(), and find().
13. Form Handling and Validation.
14. Browser localStorage.
15. Component-Based Architecture.

## 5. Project Structure

```text
medicare-pharmacy/
    src/
        assets/
        components/
            Navbar.jsx
            Footer.jsx
            ProductCard.jsx
        pages/
            Register.jsx
            Login.jsx
            Logout.jsx
            Home.jsx
            Products.jsx
            ProductDetails.jsx
            Cart.jsx
            Checkout.jsx
            OrderSuccess.jsx
            DeliveryTracking.jsx
            Wishlist.jsx
            Profile.jsx
            MyOrders.jsx
        App.jsx
        App.css
        main.jsx
    index.html
    package.json
    README.md
```

## 6. Installation and Setup

### Step 1: Clone the Repository

```bash
git clone YOUR_GITHUB_REPOSITORY_URL
```

### Step 2: Navigate to the Project Folder

```bash
cd medicare-pharmacy
```

### Step 3: Install Dependencies

```bash
npm install
```

### Step 4: Start the Development Server

```bash
npm run dev
```

### Step 5: Open in Browser

```text
http://localhost:5173/
```

## 7. Data Storage

The application uses browser localStorage to store demo application data.

1. Login state.
2. Cart products.
3. Wishlist products.
4. Current order details.

## 8. Future Enhancements

1. Integrate Django REST Framework as the backend.
2. Connect MySQL database for permanent data storage.
3. Implement secure authentication using JWT.
4. Integrate a real payment gateway.
5. Implement real-time delivery tracking.
6. Add an admin dashboard.
7. Add product reviews and ratings.

## 9. Project Limitations

1. This is a frontend-only demonstration project.
2. Authentication is not connected to a secure backend.
3. Payment options are for demonstration purposes only.
4. Delivery tracking displays demo order stages, not live courier updates.
5. User and order data are stored in browser localStorage.

## 10. Author

Project Name: Medicare - Online Pharmacy Store

Domain: Healthcare E-commerce

Technology: React.js

Project Type: Frontend Web Application
