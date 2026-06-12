<p align="center">
  <img src="frontend/public/favicon.svg" alt="ShopSphere Logo" width="80" />
</p>

<h1 align="center">🛍️ ShopSphere</h1>

<p align="center">
  <strong>A Premium Full-Stack E-Commerce Platform</strong>
  <br />
  Built with React, Node.js, Express, MongoDB & Tailwind CSS
</p>

<p align="center">
  <img src="https://img.shields.io/badge/React-20232A?style=for-the-badge&logo=react&logoColor=61DAFB" alt="React" />
  <img src="https://img.shields.io/badge/Vite-646CFF?style=for-the-badge&logo=vite&logoColor=white" alt="Vite" />
  <img src="https://img.shields.io/badge/Tailwind_CSS-38B2AC?style=for-the-badge&logo=tailwind-css&logoColor=white" alt="Tailwind" />
  <img src="https://img.shields.io/badge/Node.js-339933?style=for-the-badge&logo=nodedotjs&logoColor=white" alt="Node.js" />
  <img src="https://img.shields.io/badge/Express.js-000000?style=for-the-badge&logo=express&logoColor=white" alt="Express" />
  <img src="https://img.shields.io/badge/MongoDB-4EA94B?style=for-the-badge&logo=mongodb&logoColor=white" alt="MongoDB" />
  <img src="https://img.shields.io/badge/Redux-593D88?style=for-the-badge&logo=redux&logoColor=white" alt="Redux" />
  <img src="https://img.shields.io/badge/Framer_Motion-0055FF?style=for-the-badge&logo=framer&logoColor=white" alt="Framer Motion" />
</p>

---

## ✨ Features

### 🛒 Customer Features
- **Landing Page** — Animated hero section, floating elements, testimonials, trust badges, newsletter CTA
- **Product Browsing** — Grid/List view, advanced filters (category, price, rating), sorting, pagination
- **Product Details** — Image gallery, reviews, related products, color/size selection, stock tracking
- **Shopping Cart** — Quantity management, coupon application, persistent state across sessions
- **Checkout Flow** — Shipping info form, multiple payment methods (COD, Stripe, Razorpay)
- **User Authentication** — Register/Login with JWT, password hashing, protected routes
- **User Profile** — Edit profile, manage address, upload avatar
- **Wishlist** — Save favorite products, toggle from product cards
- **Order Management** — Place orders, view history, track order status, cancel orders
- **Search** — Full-text product search with filters

### 🔧 Admin Dashboard
- **Dashboard** — Revenue cards, monthly stats, order/product/user counts, low stock alerts
- **Product Management** — CRUD operations, bulk upload, stock tracking, featured toggle
- **Order Management** — View all orders, update status (confirmed → processing → shipped → delivered)
- **Customer Management** — View registered users, roles, join dates
- **Category Management** — Add/delete categories with icons
- **Coupon System** — Percentage/fixed discounts, usage limits, expiry dates, min order amounts
- **Analytics** — Sales overview charts, top products, category performance breakdown
- **Settings** — Site configuration, shipping & tax settings

### 🎨 UI/UX Highlights
- Glassmorphism design with backdrop blur effects
- Framer Motion animations (page transitions, hover effects, floating elements)
- Fully responsive — mobile-first design
- Premium color scheme with gradient accents
- Soft shadows, micro-interactions, smooth transitions
- Loading skeletons and spinners for all async operations
- Toast notifications for all user actions

---

## 🏗️ Tech Stack

### Frontend
| Technology | Purpose |
|------------|---------|
| React 18 | UI Library |
| Vite 5 | Build Tool & Dev Server |
| Tailwind CSS 3 | Utility-first CSS Framework |
| Framer Motion 11 | Animations & Transitions |
| Redux Toolkit | State Management |
| React Router DOM 6 | Client-side Routing |
| Axios | HTTP Client |
| React Icons | Icon Library |
| React Hot Toast | Toast Notifications |
| React Helmet Async | SEO Meta Tags |
| Chart.js + react-chartjs-2 | Analytics Charts |
| React Dropzone | File Upload UI |

### Backend
| Technology | Purpose |
|------------|---------|
| Node.js | Runtime Environment |
| Express.js | Web Framework |
| MongoDB + Mongoose | Database & ODM |
| JWT (jsonwebtoken) | Authentication |
| Bcryptjs | Password Hashing |
| Helmet | Security Headers |
| CORS | Cross-Origin Resource Sharing |
| express-rate-limit | Rate Limiting |
| express-validator | Input Validation |
| express-mongo-sanitize | NoSQL Injection Prevention |
| Multer | File Upload Handling |
| Cloudinary | Cloud Image Storage |
| Stripe | Payment Processing |
| Razorpay | Payment Processing |
| Nodemailer | Email Service |

---

## 📁 Project Structure

```
shopsphere/
├── backend/                     # Express API Server
│   ├── config/                  # DB & Cloudinary config
│   ├── controllers/             # Route handlers (10 controllers)
│   ├── middleware/               # Auth, error, upload, validation
│   ├── models/                  # Mongoose schemas (8 models)
│   ├── routes/                  # API route definitions (9 route files)
│   ├── utils/                   # Helpers, seed data, error response
│   ├── server.js                # Entry point
│   └── .env                     # Environment variables
│
├── frontend/                    # React Client
│   ├── public/                  # Static assets
│   ├── src/
│   │   ├── api/                 # Axios instance & API service functions
│   │   ├── components/
│   │   │   ├── layout/          # Navbar, Footer, Layouts (Auth, Admin, Main)
│   │   │   ├── product/         # ProductCard, ProductGrid, ProductFilter
│   │   │   └── ui/              # Button, Badge, Spinner, Skeleton
│   │   ├── context/             # ThemeContext (dark/light mode)
│   │   ├── hooks/               # useAuth, useCart, useInView
│   │   ├── pages/
│   │   │   ├── customer/        # 15 customer pages
│   │   │   └── admin/           # 9 admin pages
│   │   ├── redux/
│   │   │   ├── slices/          # 6 Redux slices
│   │   │   └── store.js         # Redux store config
│   │   └── utils/               # Helper functions
│   ├── index.html
│   ├── vite.config.js
│   ├── tailwind.config.js
│   └── package.json
│
├── .gitignore
└── README.md
```

---

## 🚀 Quick Start

### Prerequisites
- [Node.js](https://nodejs.org/) v18+
- [MongoDB](https://www.mongodb.com/try/download/community) (local or [Atlas](https://www.mongodb.com/atlas))
- [Git](https://git-scm.com/)

### 1️⃣ Clone & Install

```bash
git clone https://github.com/eddalanaveenkumar-ui/shopsphere.git
cd shopsphere

# Install backend dependencies
cd backend
npm install

# Install frontend dependencies
cd ../frontend
npm install
```

### 2️⃣ Environment Variables

Create `backend/.env` (a template is already provided):

```env
PORT=5000
NODE_ENV=development
MONGODB_URI=mongodb://localhost:27017/shopsphere
JWT_SECRET=your_jwt_secret_key_change_this_in_production
JWT_EXPIRE=30d

# Optional - for payment features
STRIPE_SECRET_KEY=your_stripe_secret_key
RAZORPAY_KEY_ID=your_razorpay_key_id
RAZORPAY_KEY_SECRET=your_razorpay_key_secret

# Optional - for image uploads
CLOUDINARY_CLOUD_NAME=your_cloud_name
CLOUDINARY_API_KEY=your_cloudinary_api_key
CLOUDINARY_API_SECRET=your_cloudinary_api_secret

# Optional - for email features
SMTP_HOST=smtp.gmail.com
SMTP_PORT=587
SMTP_EMAIL=your_email@gmail.com
SMTP_PASSWORD=your_app_password

FRONTEND_URL=http://localhost:5173
```

### 3️⃣ Seed the Database

```bash
cd backend
node utils/seed.js
```

This creates:
- **8 categories** — Electronics, Fashion, Home & Living, Beauty, Sports, Books, Toys & Games, Automotive
- **12 original products** + **160 auto-generated products** (20 per category)
- **3 coupons** — `WELCOME20` (20% off), `SAVE500` (₹500 off), `FREESHIP` (free shipping)
- **1 admin user** — `admin@shopsphere.com` / `admin123`

### 4️⃣ Start Development

**Terminal 1 — Backend:**
```bash
cd backend
npm run dev
```

**Terminal 2 — Frontend:**
```bash
cd frontend
npm run dev
```

Visit **http://localhost:5173** 🎉

---

## 🔐 Default Accounts

| Role | Email | Password |
|------|-------|----------|
| **Admin** | admin@shopsphere.com | admin123 |
| **Customer** | Register at /register | (your choice) |

---

## 📖 API Documentation

Base URL: `http://localhost:5000/api`

### Authentication

| Method | Endpoint | Description | Auth |
|--------|----------|-------------|------|
| POST | `/auth/register` | Register new user | Public |
| POST | `/auth/login` | Login user | Public |
| GET | `/auth/me` | Get current user | Private |
| PUT | `/auth/me` | Update profile | Private |
| PUT | `/auth/update-password` | Change password | Private |
| PUT | `/auth/avatar` | Upload avatar | Private |
| POST | `/auth/forgot-password` | Request password reset | Public |

**Register Request:**
```json
{
  "name": "John Doe",
  "email": "john@example.com",
  "password": "password123"
}
```

**Login Response:**
```json
{
  "success": true,
  "token": "eyJhbGciOiJIUzI1NiIs...",
  "user": {
    "_id": "...",
    "name": "John Doe",
    "email": "john@example.com",
    "role": "user"
  }
}
```

### Products

| Method | Endpoint | Description | Auth |
|--------|----------|-------------|------|
| GET | `/products` | Get all products | Public |
| GET | `/products/featured` | Get featured products | Public |
| GET | `/products/:id` | Get product by ID | Public |
| GET | `/products/slug/:slug` | Get product by slug | Public |
| GET | `/products/:productId/reviews` | Get product reviews | Public |
| POST | `/products/:productId/reviews` | Create review | Private |
| POST | `/products` | Create product | Admin |
| PUT | `/products/:id` | Update product | Admin |
| DELETE | `/products/:id` | Delete product | Admin |

**Query Parameters (GET /products):**
```
?page=1          — Page number
&limit=12        — Items per page
&search=wireless — Full-text search
&category=ID     — Filter by category
&minPrice=1000   — Minimum price
&maxPrice=50000  — Maximum price
&sort=newest     — Sort (newest|price-asc|price-desc|rating|popular|name)
&inStock=true    — Only in-stock items
&isFeatured=true — Only featured items
&rating=4        — Minimum rating
```

### Cart

| Method | Endpoint | Description | Auth |
|--------|----------|-------------|------|
| GET | `/cart` | Get user's cart | Private |
| POST | `/cart` | Add item to cart | Private |
| PUT | `/cart/:itemId` | Update item quantity | Private |
| DELETE | `/cart/:itemId` | Remove item from cart | Private |
| DELETE | `/cart` | Clear cart | Private |
| POST | `/cart/coupon` | Apply coupon code | Private |
| DELETE | `/cart/coupon` | Remove coupon | Private |

**Add to Cart Request:**
```json
{
  "productId": "...",
  "quantity": 2,
  "size": "Medium",
  "color": "Black"
}
```

### Wishlist

| Method | Endpoint | Description | Auth |
|--------|----------|-------------|------|
| GET | `/wishlist` | Get wishlist | Private |
| POST | `/wishlist` | Add product to wishlist | Private |
| DELETE | `/wishlist/:productId` | Remove from wishlist | Private |
| GET | `/wishlist/check/:productId` | Check if in wishlist | Private |

### Orders

| Method | Endpoint | Description | Auth |
|--------|----------|-------------|------|
| POST | `/orders` | Create new order | Private |
| GET | `/orders` | Get user's orders | Private |
| GET | `/orders/:id` | Get order by ID | Private |
| GET | `/orders/number/:orderNumber` | Get order by number | Private |
| GET | `/orders/:id/track` | Track order status | Private |
| PUT | `/orders/:id/cancel` | Cancel order | Private |

**Create Order Request:**
```json
{
  "shippingInfo": {
    "street": "123 Main St",
    "city": "Mumbai",
    "state": "Maharashtra",
    "zipCode": "400001",
    "country": "India",
    "phone": "+91 9876543210"
  },
  "paymentMethod": "cod",
  "notes": "Leave at door"
}
```

### Payments

| Method | Endpoint | Description | Auth |
|--------|----------|-------------|------|
| POST | `/payments/stripe` | Create Stripe payment intent | Private |
| POST | `/payments/razorpay` | Create Razorpay order | Private |
| POST | `/payments/verify` | Verify payment | Private |

### Categories

| Method | Endpoint | Description | Auth |
|--------|----------|-------------|------|
| GET | `/categories` | Get all categories | Public |
| GET | `/categories/:id` | Get category by ID | Public |
| POST | `/categories` | Create category | Admin |
| PUT | `/categories/:id` | Update category | Admin |
| DELETE | `/categories/:id` | Delete category | Admin |

### Coupons (Admin)

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/coupons` | Get all coupons |
| GET | `/coupons/:id` | Get coupon by ID |
| POST | `/coupons` | Create coupon |
| PUT | `/coupons/:id` | Update coupon |
| DELETE | `/coupons/:id` | Delete coupon |

### Admin

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/admin/dashboard` | Dashboard stats (revenue, orders, users) |
| GET | `/admin/analytics?period=monthly` | Sales analytics, top products, category breakdown |
| GET | `/admin/orders?status=pending&page=1` | All orders with status filter |
| PUT | `/admin/orders/:id` | Update order status |
| GET | `/admin/products?page=1&status=active` | All products with status filter |

### Error Response Format

```json
{
  "success": false,
  "error": "Error message describing what went wrong",
  "errors": [
    { "field": "email", "message": "Please provide a valid email" }
  ]
}
```

---

## 🗄️ Database Models

### User
```javascript
{
  name: String,        // Required, 2-50 chars
  email: String,       // Required, unique, lowercase
  password: String,    // Required, min 6 chars (hashed, not returned)
  avatar: { public_id, url },
  role: String,        // 'user' | 'admin'
  phone: String,
  address: { street, city, state, zipCode, country },
  emailVerified: Boolean
}
```

### Product
```javascript
{
  title: String,           // Required, max 120
  slug: String,            // Unique, auto-generated from title
  description: String,     // Required, max 2000
  shortDescription: String, // Max 300
  images: [{ public_id, url }],
  category: ObjectId,      // Reference to Category
  subcategory: String,
  brand: String,
  price: Number,           // Required, min 0
  comparePrice: Number,    // For showing discount
  costPrice: Number,
  stock: Number,           // Required, min 0
  lowStockThreshold: Number, // Default 10
  sku: String,             // Unique, auto-generated
  tags: [String],
  sizes: [String],
  colors: [{ name, hex }],
  features: [String],
  rating: Number,          // 0-5, auto-calculated from reviews
  numReviews: Number,
  isFeatured: Boolean,
  isActive: Boolean,
  discount: Number,        // 0-100, auto-calculated
  salesCount: Number
}
```

### Order
```javascript
{
  orderNumber: String,     // Auto-generated (SS-XXXX-XXXX)
  user: ObjectId,          // Reference to User
  items: [{
    product: ObjectId,
    name, image, price, quantity, size, color
  }],
  shippingInfo: { street, city, state, zipCode, country, phone },
  paymentInfo: { method, status, stripePaymentId, razorpayPaymentId },
  subtotal: Number,
  shippingCost: Number,    // Free above ₹500
  taxAmount: Number,       // 18% GST
  discount: Number,
  couponCode: String,
  totalAmount: Number,
  orderStatus: String,     // pending → confirmed → processing → shipped → delivered
  trackingNumber: String,
  estimatedDelivery: Date
}
```

### Additional Models
- **Cart** — User's cart with items, totals, coupon
- **Wishlist** — User's saved products
- **Coupon** — Discount codes (percentage/fixed, usage limits, expiry)
- **Category** — Product categories with hierarchy support
- **Review** — Product reviews with ratings, verified purchase flag

---

## 🌐 Frontend Pages & Routes

### Customer Pages (`/`)
| Path | Page | Description |
|------|------|-------------|
| `/` | LandingPage | Animated hero, features, testimonials, CTA |
| `/products` | ProductListing | Grid/List with filters, sort, pagination |
| `/products/:id` | ProductDetails | Gallery, reviews, related, add-to-cart |
| `/categories` | CategoryPage | All categories grid |
| `/cart` | CartPage | Items, quantities, coupon, summary |
| `/wishlist` | WishlistPage | Saved products grid |
| `/checkout` | CheckoutPage | Shipping form, payment selection |
| `/order-success/:id` | OrderSuccess | Confirmation with order details |
| `/orders` | OrderHistory | All past orders list |
| `/orders/:id` | OrderDetail | Timeline, tracking, items, summary |
| `/profile` | ProfilePage | Edit info, view address |
| `/login` | LoginPage | Sign in form |
| `/register` | RegisterPage | Sign up form |
| `/forgot-password` | ForgotPassword | Email reset request |
| `/about` | AboutPage | Company story, stats |
| `/contact` | ContactPage | Contact form, info |

### Admin Pages (`/admin`)
| Path | Page | Description |
|------|------|-------------|
| `/admin` | Dashboard | Revenue cards, stats overview |
| `/admin/products` | AdminProducts | Product table, search, delete |
| `/admin/products/add` | AddProduct | Create new product form |
| `/admin/products/:id` | AddProduct | Edit product form |
| `/admin/orders` | AdminOrders | Order table, status management |
| `/admin/customers` | AdminCustomers | User list, roles |
| `/admin/categories` | AdminCategories | Category CRUD |
| `/admin/coupons` | AdminCoupons | Coupon creation, management |
| `/admin/analytics` | Analytics | Sales charts, top products, categories |
| `/admin/settings` | Settings | Store configuration |

---

## 📦 Deployment Guide

### Frontend → Vercel

```bash
# Install Vercel CLI
npm install -g vercel

# Deploy
cd frontend
vercel --prod
```

**Environment Variables on Vercel:**
```
VITE_API_URL=https://your-backend-url.com/api
```

### Backend → Render

1. Push code to GitHub
2. Go to [Render Dashboard](https://dashboard.render.com/)
3. Click **New +** → **Web Service**
4. Connect your GitHub repo
5. Configure:
   - **Name:** `shopsphere-api`
   - **Root Directory:** `backend`
   - **Build Command:** `npm install`
   - **Start Command:** `npm start`
6. Add environment variables (all from `.env`)
7. Deploy

### Backend → Railway

```bash
# Install Railway CLI
npm install -g @railway/cli

cd backend
railway login
railway up
```

### Database → MongoDB Atlas

1. Create free cluster at [MongoDB Atlas](https://www.mongodb.com/atlas)
2. Click **Connect** → **Connect your application**
3. Copy connection string
4. Update `MONGODB_URI` in your `.env`:
   ```
   MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/shopsphere?retryWrites=true&w=majority
   ```
5. In Atlas, go to **Network Access** → **Add IP Address** → `0.0.0.0/0` (Allow all)

### Complete Production Checklist

- [ ] Replace all placeholder values in `.env` with real API keys
- [ ] Set `NODE_ENV=production`
- [ ] Use a strong, unique `JWT_SECRET`
- [ ] Enable Stripe/Razorpay live keys (not test)
- [ ] Configure Cloudinary for image uploads
- [ ] Set up SMTP for transactional emails
- [ ] Enable MongoDB Atlas IP whitelist
- [ ] Deploy frontend to Vercel
- [ ] Deploy backend to Render/Railway
- [ ] Update `FRONTEND_URL` in backend `.env`
- [ ] Update `VITE_API_URL` in frontend
- [ ] Run `npm run build` on frontend for production bundle

---

## 🧪 Running Tests

```bash
# Backend
cd backend
npm test

# Frontend
cd frontend
npm run build    # Verify production build
```

---

## 🤝 Contributing

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/amazing-feature`)
3. Commit changes (`git commit -m 'Add amazing feature'`)
4. Push to branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

---

## 📄 License

This project is licensed under the MIT License — see the [LICENSE](LICENSE) file for details.

---

<p align="center">
  Made with ❤️ by <a href="https://github.com/eddalanaveenkumar-ui">Naveen Kumar</a>
  <br />
  <a href="https://github.com/eddalanaveenkumar-ui/shopsphere">GitHub Repo</a>
  ·
  <a href="#-quick-start">Quick Start</a>
  ·
  <a href="#-api-documentation">API Docs</a>
  ·
  <a href="#-deployment-guide">Deploy</a>
</p>
