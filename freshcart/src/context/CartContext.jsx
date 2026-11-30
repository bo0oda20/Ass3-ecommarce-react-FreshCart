import { createContext, useContext } from 'react'
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { useNavigate } from 'react-router-dom'
import toast from 'react-hot-toast'
import { addToCart, clearCart, getCart, removeCartItem, updateCartItem } from '../api/services'
import { getErrorMessage } from '../utils/helpers'
import { useAuth } from './AuthContext'

const CartContext = createContext(null)

export function CartProvider({ children }) {
  const { token } = useAuth()
  const queryClient = useQueryClient()
  const navigate = useNavigate()

  const { data, isLoading } = useQuery({
    queryKey: ['cart', token],
    queryFn: getCart,
    enabled: !!token,
  })

  const refreshCart = () => queryClient.invalidateQueries({ queryKey: ['cart'] })
  const onError = (error) => toast.error(getErrorMessage(error))

  const addMutation = useMutation({
    mutationFn: addToCart,
    onSuccess: (res) => {
      toast.success(res.message || 'Product added successfully to your cart')
      refreshCart()
    },
    onError,
  })

  const updateMutation = useMutation({
    mutationFn: updateCartItem,
    onSuccess: () => refreshCart(),
    onError,
  })

  const removeMutation = useMutation({
    mutationFn: removeCartItem,
    onSuccess: () => {
      toast.success('Product removed from your cart')
      refreshCart()
    },
    onError,
  })

  const clearMutation = useMutation({
    mutationFn: clearCart,
    onSuccess: () => {
      toast.success('Your cart is empty now')
      refreshCart()
    },
    onError,
  })

  // guests are sent to the login page
  const requireLogin = () => {
    if (token) return false
    toast.error('Please login first')
    navigate('/login')
    return true
  }

  const addItem = (productId) => {
    if (requireLogin()) return
    addMutation.mutate(productId)
  }

  const updateItem = (productId, count) => {
    if (count < 1) return removeMutation.mutate(productId)
    updateMutation.mutate({ productId, count })
  }

  const removeItem = (productId) => removeMutation.mutate(productId)
  const clearAll = () => clearMutation.mutate()

  const cart = data?.data
  const value = {
    isLoading,
    items: cart?.products || [],
    cartId: data?.cartId || cart?._id,
    count: data?.numOfCartItems || 0,
    total: cart?.totalCartPrice || 0,
    addItem,
    updateItem,
    removeItem,
    clearAll,
    addingId: addMutation.isPending ? addMutation.variables : null,
    updatingId: updateMutation.isPending ? updateMutation.variables.productId : null,
    removingId: removeMutation.isPending ? removeMutation.variables : null,
    isClearing: clearMutation.isPending,
  }

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>
}

// eslint-disable-next-line react-refresh/only-export-components
export function useCart() {
  return useContext(CartContext)
}
