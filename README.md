# ShopHub - E-Commerce Dashboard

A modern, fully-organized e-commerce dashboard built with Next.js 14, React 18, TypeScript, and Tailwind CSS.

## 🎯 Features

✅ **Well-Organized Structure**
- Separate pages for each section (Dashboard, Products, Customers, Orders)
- Reusable components (Sidebar, NavItem, StatCard, Modal)
- Clean component architecture

✅ **Dashboard Features**
- Statistics cards with revenue, orders, and customer data
- Recent orders overview
- Charts placeholder for adding chart libraries
- Sales analytics

✅ **Product Management**
- View all products in a searchable table
- Add new products with modal form
- Edit existing products
- Delete products
- Stock level tracking
- Status badges (Active, Low Stock, Inactive)

✅ **Customer Management**
- View all customers with detailed information
- Search by name or email
- Customer statistics (total orders, amount spent)
- Join date tracking

✅ **Order Management**
- View all orders with status tracking
- Search by order number or customer name
- Order statistics (pending, delivered, cancelled)
- Date and amount information

✅ **UI Components**
- Responsive sidebar with collapse/expand
- Active navigation highlighting
- Modal dialogs for forms
- Statistics cards
- Status badges
- Search functionality

## 📁 Project Structure

```
ecommerce-nextjs/
├── src/
│   ├── app/
│   │   ├── layout.tsx              # Root layout with sidebar
│   │   ├── page.tsx                # Redirect to dashboard
│   │   ├── globals.css             # Global styles
│   │   ├── dashboard/
│   │   │   └── page.tsx            # Dashboard page
│   │   ├── products/
│   │   │   └── page.tsx            # Products page
│   │   ├── customers/
│   │   │   └── page.tsx            # Customers page
│   │   └── orders/
│   │       └── page.tsx            # Orders page
│   └── components/
│       ├── Sidebar.tsx             # Main sidebar navigation
│       ├── NavItem.tsx             # Navigation item component
│       ├── StatCard.tsx            # Statistics card component
│       └── Modal.tsx               # Modal dialog component
├── package.json                    # Dependencies
├── next.config.js                  # Next.js configuration
├── tsconfig.json                   # TypeScript configuration
├── tailwind.config.ts              # Tailwind CSS configuration
└── postcss.config.js               # PostCSS configuration
```

## 🚀 Quick Start

### 1. Extract the ZIP file
```bash
unzip ecommerce-dashboard.zip
cd ecommerce-nextjs
```

### 2. Install Dependencies
```bash
npm install
```

### 3. Run Development Server
```bash
npm run dev
```

### 4. Open in Browser
Visit: **http://localhost:3000**

## 📖 Navigation

- **Dashboard** - `/dashboard` - Main dashboard with statistics
- **Products** - `/products` - Product management and inventory
- **Customers** - `/customers` - Customer data and information
- **Orders** - `/orders` - Order tracking and management

## 🎨 Customization

### Change Colors
Edit `tailwind.config.ts`:
```typescript
colors: {
  primary: "#3b82f6",      // Blue
  secondary: "#10b981",    // Green
  danger: "#ef4444",       // Red
  warning: "#f59e0b",      // Yellow
}
```

### Change Brand Name
Edit `src/components/Sidebar.tsx`:
```typescript
{isOpen && <h1 className="text-2xl font-bold">Your Store</h1>}
```

### Add Navigation Items
Edit `src/components/Sidebar.tsx` in the `navItems` array

### Modify Products
Edit the `initialProducts` array in `src/app/products/page.tsx`

## 🔧 Available Scripts

```bash
npm run dev      # Start development server
npm run build    # Build for production
npm start        # Run production build
npm run lint     # Run ESLint
```

## 📦 Dependencies

- **next** (14.2.0) - React framework
- **react** (18.2.0) - UI library
- **typescript** (5.3.3) - Type safety
- **tailwindcss** (3.3.6) - Styling
- **lucide-react** (0.263.1) - Icons
- **autoprefixer** - CSS vendor prefixing
- **postcss** - CSS processing

## 🐛 Troubleshooting

### npm install fails
```bash
npm cache clean --force
npm install --legacy-peer-deps
```

### Port 3000 already in use
```bash
npm run dev -- -p 3001
```

### Build errors
```bash
rm -rf .next node_modules
npm install
npm run build
```

### Module not found
Make sure all files are in the correct locations according to the project structure

## 🔐 Security Notes

This is a frontend-only dashboard. For production:
- Add backend API integration
- Implement user authentication
- Add database (MongoDB, PostgreSQL, etc.)
- Set up proper error handling
- Add input validation
- Implement rate limiting

## 📱 Responsive Design

✅ Works on:
- Desktop (1920px+)
- Laptop (1366px)
- Tablet (768px)
- Mobile (320px+)

## 🎓 Component Documentation

### Sidebar Component
- Collapsible navigation sidebar
- Active page highlighting
- Logout button
- Responsive for mobile

### NavItem Component
- Active state detection
- Icon display
- Link navigation
- Conditional text visibility

### StatCard Component
- Display statistics with icons
- Optional change indicator
- Color customization
- Responsive layout

### Modal Component
- Modal dialog with close button
- Customizable title
- Form content support
- Background overlay

## 🚀 Future Enhancements

- [ ] Database integration
- [ ] User authentication
- [ ] API integration
- [ ] Chart library (Chart.js, Recharts)
- [ ] Advanced analytics
- [ ] Payment processing
- [ ] Export functionality
- [ ] Advanced filtering and sorting
- [ ] Bulk operations
- [ ] Dark mode

## 📚 Tech Stack

- **Framework**: Next.js 14.2
- **Library**: React 18.2
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **Icons**: Lucide React

## 📝 License

Open source - feel free to use for your projects

## 👨‍💻 Support

For issues or questions:
1. Check the code comments
2. Review the project structure
3. Refer to official documentation:
   - [Next.js Docs](https://nextjs.org/docs)
   - [React Docs](https://react.dev)
   - [Tailwind CSS Docs](https://tailwindcss.com)
   - [TypeScript Docs](https://www.typescriptlang.org)

---

**Ready to build? Happy coding! 🚀**
