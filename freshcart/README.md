# FreshCart

E-commerce front end built with React + Vite, Tailwind CSS, React Router, Context API and React Query.
API: https://ecommerce.routemisr.com/api/v1

## Run

```bash
npm install
npm run dev      # development
npm run build    # production build (deploy the dist folder, vercel.json handles SPA routing)
```

## Features / API endpoints used

| Area | Endpoints |
| --- | --- |
| Auth | signup, signin, forgotPasswords, verifyResetCode, resetPassword, changeMyPassword, verifyToken, updateMe |
| Products | products (pagination, search, sort, category/brand/price filters), products/:id |
| Categories | categories, categories/:id, categories/:id/subcategories |
| Brands | brands, brands/:id |
| Cart | get, add, update count, remove item, clear cart |
| Wishlist | get, add, remove |
| Orders | cash order, Stripe checkout session (online), orders/user/:id |
| Addresses | get, add, remove (used in Account and Checkout) |

## Structure

- `src/api` axios client (token header) and all endpoint functions
- `src/context` Auth, Cart, Wishlist state
- `src/components` shared UI (Navbar, ProductCard, Pagination ...)
- `src/pages` one file per page
