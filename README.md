# 🛍️ Clothify - Premium Clothing E-Commerce Platform

A professional, modern e-commerce webstore for clothing with a complete backend (WooCommerce-style features) and a beautiful React frontend.

![Clothify Banner](https://images.unsplash.com/photo-1469334031218-e382a71b716b?w=1200)

## ✨ Features

### Backend Features (Complete WooCommerce-Style API)
- **Product Management**: Full CRUD operations, categories, tags, attributes, variations
- **Shopping Cart**: Add, update, remove items, quantity management
- **Order System**: Complete order processing workflow with status tracking
- **Order Management (Admin)**: View, update, cancel orders, filter by status
- **Customer Management**: Registration, login, profiles, order history
- **Customer Management (Admin)**: View all customers, search, manage addresses
- **Address Management**: Multiple addresses per customer, default address
- **Coupons & Discounts**: Percentage, fixed amount, free shipping coupons
- **Reviews & Ratings**: Product reviews with aggregate ratings
- **SEO Features**: 
  - Dynamic sitemap generation
  - Schema.org structured data (Product, WebStore, Organization)
  - Meta tags optimization
  - Open Graph tags
  - Canonical URLs
- **Search**: Global search with autocomplete
- **Categories**: Hierarchical category management
- **Statistics**: Dashboard data for admin
- **Currency**: PKR (Pakistani Rupees) - easily configurable

### Frontend Features (Modern React UI)
- **Responsive Design**: Mobile-first, works on all devices
- **Home Page**: Hero section, featured products, categories, newsletter
- **Shop Page**: Advanced filtering, sorting, pagination, grid/list views
- **Product Detail**: Image gallery, variations, reviews, related products
- **Shopping Cart**: Full cart management, coupon application
- **Checkout**: Multi-step checkout with form validation
- **Order Success**: Order confirmation page
- **Search**: Real-time search with autocomplete
- **State Management**: Zustand for global state
- **Modern Styling**: Tailwind CSS with custom design system

### Account Management System
- **User Registration**: Create account with email, password
- **User Login**: Secure authentication with session persistence
- **Profile Management**: Update personal information, phone number
- **Order History**: View all past orders with status tracking
- **Address Book**: Save multiple shipping addresses, set default
- **Password Management**: Change password with current password verification
- **Admin Dashboard**: Manage products, orders, customers, coupons, SEO settings

### Wishlist System
- **Add to Wishlist**: Save products you love with one click
- **Wishlist Page**: View all saved items at `/wishlist`
- **Move to Cart**: Easily move items from wishlist to cart
- **Remove Items**: Delete items from wishlist
- **Persistent Storage**: Wishlist saves to localStorage
- **Visual Feedback**: Heart icon fills when item is in wishlist

### Product Reviews
- **Write Reviews**: Submit reviews with name, rating (1-5 stars), and comments
- **View Reviews**: See all reviews on product page
- **Review Modal**: Clean modal interface for submitting reviews
- **Star Ratings**: Interactive 5-star rating selector
- **Success Feedback**: Reviews appear immediately after submission

## 🚀 Quick Start

### Prerequisites
- Node.js 18+ 
- npm or yarn

### Installation

1. **Install Backend Dependencies**
```bash
cd backend
npm install
```

2. **Install Frontend Dependencies**
```bash
cd frontend
npm install
```

### Running the Application

1. **Start the Backend Server**
```bash
cd backend
npm run dev
```
Backend will run on: http://localhost:5000

2. **Start the Frontend Development Server**
```bash
cd frontend
npm run dev
```
Frontend will run on: http://localhost:3000

## 📁 Project Structure

```
├── backend/
│   ├── server.js          # Main Express server
│   ├── package.json
│   └── ... (routes, models, etc. integrated in server.js)
│
├── frontend/
│   ├── src/
│   │   ├── components/    # React components
│   │   │   ├── Header.jsx
│   │   │   ├── Footer.jsx
│   │   │   └── ProductCard.jsx
│   │   ├── pages/         # Page components
│   │   │   ├── Home.jsx
│   │   │   ├── Shop.jsx
│   │   │   ├── Product.jsx
│   │   │   ├── Cart.jsx
│   │   │   ├── Checkout.jsx
│   │   │   └── OrderSuccess.jsx
│   │   ├── store/         # Zustand stores
│   │   │   └── cartStore.js
│   │   ├── App.jsx
│   │   ├── main.jsx
│   │   └── index.css
│   ├── index.html
│   ├── package.json
│   ├── vite.config.js
│   ├── tailwind.config.js
│   └── postcss.config.js
│
└── README.md
```

## 🔌 API Endpoints

### Products
- `GET /api/products` - Get all products (with filtering, sorting, pagination)
- `GET /api/products/:slug` - Get single product
- `GET /api/products-featured/list` - Get featured products
- `GET /api/products-on-sale/list` - Get sale products
- `GET /api/products-new/list` - Get new arrivals

### Categories
- `GET /api/categories` - Get all categories
- `GET /api/categories/:slug` - Get category with products

### Cart
- `GET /api/cart/:cartId` - Get cart
- `POST /api/cart/:cartId/items` - Add item to cart
- `PUT /api/cart/:cartId/items/:itemId` - Update cart item
- `DELETE /api/cart/:cartId/items/:itemId` - Remove item
- `POST /api/cart/:cartId/apply-coupon` - Apply coupon
- `DELETE /api/cart/:cartId/coupon` - Remove coupon

### Orders
- `POST /api/orders` - Create order
- `GET /api/orders` - Get all orders (Admin) with filtering & pagination
- `GET /api/orders/:id` - Get order
- `GET /api/orders/customer/:email` - Get customer orders
- `PUT /api/orders/:id` - Update order (Admin)
- `PUT /api/orders/:id/status` - Update order status (Admin)
- `DELETE /api/orders/:id` - Delete order (Admin)

### Customers
- `POST /api/customers` - Register
- `POST /api/customers/login` - Login
- `GET /api/customers` - Get all customers (Admin)
- `GET /api/customers/:id` - Get profile
- `PUT /api/customers/:id` - Update profile
- `PUT /api/customers/:id/password` - Change password
- `POST /api/customers/:id/addresses` - Add address
- `PUT /api/customers/:id/addresses/:addressId` - Update address
- `DELETE /api/customers/:id/addresses/:addressId` - Delete address

### Reviews
- `POST /api/reviews` - Add review
- `GET /api/reviews/product/:productId` - Get product reviews

### SEO
- `GET /api/sitemap.xml` - Dynamic sitemap
- `GET /api/structured-data/product/:slug` - Product structured data
- `GET /api/structured-data/store` - Store structured data
- `GET /api/seo/settings` - SEO settings
- `PUT /api/seo/settings` - Update SEO settings

### Search
- `GET /api/search?q=query` - Global search

### Coupons
- `GET /api/coupons/validate/:code` - Validate coupon
- `GET /api/coupons` - Get all coupons

### Statistics
- `GET /api/stats` - Dashboard statistics

## 🎨 Design System

### Color Palette
- **Primary**: Sky Blue (#0ea5e9)
- **Accent**: Fuchsia (#d946ef)
- **Neutral**: Gray scale

### Typography
- **Display**: Playfair Display (serif)
- **Body**: Inter (sans-serif)

### Components
- Cards with hover effects
- Modern buttons with transitions
- Form inputs with focus states
- Responsive grid layouts

## 🔒 Security Features

- Input validation
- Secure password handling (in production, use hashing)
- CORS enabled
- API rate limiting (recommended for production)
- XSS protection (recommended)

## 📊 Database

The backend uses an in-memory database for development. For production:
- MongoDB
- PostgreSQL
- MySQL

## 🚀 Deployment

### Backend
```bash
# Build for production
npm start

# Environment variables
PORT=5000
```

### Frontend
```bash
# Build for production
npm run build

# Output in dist/ folder
```

## 🛠️ Technologies Used

### Backend
- **Runtime**: Node.js
- **Framework**: Express.js
- **Features**: REST API, CORS, UUID generation

### Frontend
- **Framework**: React 18
- **Build Tool**: Vite
- **Routing**: React Router v6
- **State Management**: Zustand (Cart + Auth stores)
- **Styling**: Tailwind CSS
- **Icons**: Lucide React
- **HTTP Client**: Fetch API

## 💰 Currency Configuration

The store is configured to use **PKR (Pakistani Rupees)** with a conversion rate of **1 USD = 280 PKR**.

To change the currency or conversion rate, edit `backend/server.js`:

```javascript
const USD_TO_PKR = 280; // Change this value
```

To update the display format, edit `frontend/src/utils/currency.js`:

```javascript
export const formatPrice = (price) => {
  return `PKR ${Number(price).toLocaleString('en-PK', {
    minimumFractionDigits: 0,
    maximumFractionDigits: 0
  })}`;
};
```

## 📈 Future Enhancements

- [ ] Admin Dashboard - COMPLETED ✓
- [ ] User authentication with JWT - COMPLETED ✓
- [ ] Payment gateway integration (Stripe, PayPal)
- [ ] Email notifications
- [ ] Wishlist functionality
- [ ] Real-time inventory updates
- [ ] Image upload functionality
- [ ] Database migration (PostgreSQL/MongoDB)
- [ ] Caching (Redis)
- [ ] Rate limiting
- [ ] WebSocket for real-time updates
- [ ] Order management - COMPLETED ✓
- [ ] Customer address management - COMPLETED ✓

## 📄 License

MIT License - feel free to use this project for personal or commercial purposes.

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## 📞 Support

For support, email support@clothify.com or create an issue in the repository.

---

Made with ❤️ for the modern e-commerce experience
