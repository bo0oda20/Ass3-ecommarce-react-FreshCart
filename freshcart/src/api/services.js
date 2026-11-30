import api from './client'

const unwrap = (promise) => promise.then((res) => res.data)

/* ------------------------------ Auth ------------------------------ */
export const registerUser = (body) => unwrap(api.post('/auth/signup', body))
export const loginUser = (body) => unwrap(api.post('/auth/signin', body))
export const forgotPassword = (email) => unwrap(api.post('/auth/forgotPasswords', { email }))
export const verifyResetCode = (resetCode) => unwrap(api.post('/auth/verifyResetCode', { resetCode }))
export const resetPassword = (body) => unwrap(api.put('/auth/resetPassword', body))
export const changePassword = (body) => unwrap(api.put('/users/changeMyPassword', body))
export const verifyToken = () => unwrap(api.get('/auth/verifyToken'))
export const updateMe = (body) => unwrap(api.put('/users/updateMe/', body))

/* ---------------------------- Products ---------------------------- */
export const getProducts = (params) => unwrap(api.get('/products', { params }))
export const getProduct = (id) => unwrap(api.get(`/products/${id}`))

/* --------------------- Categories & Subcategories ------------------ */
export const getCategories = (params) => unwrap(api.get('/categories', { params }))
export const getCategory = (id) => unwrap(api.get(`/categories/${id}`))
export const getSubcategoriesOfCategory = (id) => unwrap(api.get(`/categories/${id}/subcategories`))
export const getSubcategories = () => unwrap(api.get('/subcategories'))

/* ------------------------------ Brands ----------------------------- */
export const getBrands = (params) => unwrap(api.get('/brands', { params }))
export const getBrand = (id) => unwrap(api.get(`/brands/${id}`))

/* ------------------------------- Cart ------------------------------ */
// a user without a cart gets a 404 from the API, we treat it as an empty cart
export const getCart = () =>
  unwrap(api.get('/cart')).catch((error) => {
    if (error.response?.status === 404) {
      return { numOfCartItems: 0, data: { products: [], totalCartPrice: 0 } }
    }
    throw error
  })
export const addToCart = (productId) => unwrap(api.post('/cart', { productId }))
export const updateCartItem = ({ productId, count }) => unwrap(api.put(`/cart/${productId}`, { count }))
export const removeCartItem = (productId) => unwrap(api.delete(`/cart/${productId}`))
export const clearCart = () => unwrap(api.delete('/cart'))

/* ----------------------------- Wishlist ---------------------------- */
export const getWishlist = () => unwrap(api.get('/wishlist'))
export const addToWishlist = (productId) => unwrap(api.post('/wishlist', { productId }))
export const removeFromWishlist = (productId) => unwrap(api.delete(`/wishlist/${productId}`))

/* ------------------------------ Orders ----------------------------- */
export const createCashOrder = (cartId, body) => unwrap(api.post(`/orders/${cartId}`, body))
export const createCheckoutSession = (cartId, returnUrl, body) =>
  unwrap(api.post(`/orders/checkout-session/${cartId}`, body, { params: { url: returnUrl } }))
export const getUserOrders = (userId) => unwrap(api.get(`/orders/user/${userId}`))

/* ----------------------------- Addresses --------------------------- */
export const getAddresses = () => unwrap(api.get('/addresses'))
export const addAddress = (body) => unwrap(api.post('/addresses', body))
export const removeAddress = (id) => unwrap(api.delete(`/addresses/${id}`))
