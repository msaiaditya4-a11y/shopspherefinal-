# 🛒 ShopSphere - Full Stack eCommerce Website

![PHP](https://img.shields.io/badge/PHP-8.x-777BB4?style=for-the-badge&logo=php)
![MySQL](https://img.shields.io/badge/MySQL-4479A1?style=for-the-badge&logo=mysql)
![Bootstrap](https://img.shields.io/badge/Bootstrap-5-7952B3?style=for-the-badge&logo=bootstrap)
![JavaScript](https://img.shields.io/badge/JavaScript-ES6-F7DF1E?style=for-the-badge&logo=javascript)
![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&logo=html5)
![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=for-the-badge&logo=css3)
![AJAX](https://img.shields.io/badge/AJAX-00599C?style=for-the-badge)
![Chart.js](https://img.shields.io/badge/Chart.js-FF6384?style=for-the-badge&logo=chartdotjs)
![License](https://img.shields.io/badge/License-MIT-green?style=for-the-badge)

---

# 🚀 Overview

**ShopSphere** is a modern, responsive, full-stack eCommerce web application designed to provide a seamless online shopping experience. The project includes secure user authentication, Email OTP verification, shopping cart, wishlist, checkout, order management, and a powerful admin dashboard with real-time analytics.

Developed as the **ApexPlanet Software Pvt. Ltd. Full Stack Development Internship – Capstone Project**.

---

# ✨ Features

## 👤 User Features

- User Registration
- Secure Login
- Email OTP Verification
- Forgot Password
- User Dashboard
- Product Browsing
- Product Details
- Live Search (AJAX)
- Category Filtering
- Shopping Cart
- Wishlist
- Checkout
- Order History
- Profile Management
- Responsive Design

---

## 🛠️ Admin Features

- Admin Dashboard
- Product Management
- Category Management
- User Management
- Order Management
- Sales Analytics
- Revenue Reports
- Dashboard Charts
- Product Image Upload

---

## 📊 Analytics Dashboard

- Total Users
- Total Orders
- Revenue
- Products Sold
- Monthly Sales
- Pie Chart
- Bar Chart
- Line Chart

Powered by **Chart.js**

---

# 🏗️ Tech Stack

### Frontend

- HTML5
- CSS3
- Bootstrap 5
- JavaScript (ES6)
- AJAX

### Backend

- PHP 8

### Database

- MySQL

### Libraries

- Chart.js
- PHPMailer

---

# 📂 Project Structure

```
shopsphere/

│── admin/
│── assets/
│── css/
│── js/
│── images/
│── uploads/
│── includes/
│── database/

│── index.php
│── login.php
│── register.php
│── verify-otp.php
│── products.php
│── product.php
│── cart.php
│── wishlist.php
│── checkout.php
│── dashboard.php
│── orders.php
│── about.php
│── contact.php
│── README.md
```

---

# 🔐 Security Features

- Email OTP Authentication
- Password Hashing
- SQL Injection Prevention
- Prepared Statements
- Session Management
- Input Validation
- CSRF Protection

---


# ⚙️ Installation



## Move Project

Copy the project into

```
htdocs/
```

(XAMPP)

---

## Create Database

```
shopsphere
```

Import

```
database/shopsphere.sql
```

---

## Configure Database

Update

```
includes/config.php
```

```php
$host="localhost";
$user="root";
$password="";
$db="shopsphere";
```

---

## Start Server

- Apache
- MySQL

Visit

```
http://localhost/shopsphere
```

---

# 🌐 Deployment

The project can be deployed on

- InfinityFree
- 000WebHost
- GitHub
- Hostinger
- cPanel Hosting

---

# 📈 Future Enhancements

- Razorpay Integration
- Stripe Payments
- PayPal
- Product Reviews
- Coupons
- AI Product Recommendation
- Order Tracking
- Email Notifications
- Progressive Web App (PWA)

---

# 👨‍💻 Developed By

**M Leela Sai Aditya**

Full Stack Developer

GitHub: https://github.com/yourusername

LinkedIn: https://linkedin.com/in/yourprofile

---

# 📄 License

This project is licensed under the MIT License.

---

## ⭐ If you like this project, don't forget to Star the Repository!

# Routes

TanStack Start uses **file-based routing**. Every `.tsx` file in this directory
defines a route. Do **not** create `src/pages/`, `src/routes/_app/index.tsx`, or
`app/layout.tsx` — those are Next.js / Remix conventions. The only root layout
is `src/routes/__root.tsx`.

## Conventions

| File | URL |
| --- | --- |
| `index.tsx` | `/` |
| `about.tsx` | `/about` |
| `users/index.tsx` | `/users` |
| `users/$id.tsx` | `/users/:id` (dynamic — bare `$`, no curly braces) |
| `posts/{-$category}.tsx` | `/posts/:category?` (optional segment) |
| `files/$.tsx` | `/files/*` (splat — read via `_splat` param, never `*`) |
| `_layout.tsx` | layout route (renders children via `<Outlet />`) |
| `__root.tsx` | app shell — wraps every page; preserve `<Outlet />` |

`routeTree.gen.ts` is auto-generated. Don't edit it by hand.
