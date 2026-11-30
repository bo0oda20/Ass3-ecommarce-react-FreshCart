import { createContext, useContext, useMemo } from 'react'
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { useNavigate } from 'react-router-dom'
import toast from 'react-hot-toast'
import { addToWishlist, getWishlist, removeFromWishlist } from '../api/services'
import { getErrorMessage } from '../utils/helpers'
import { useAuth } from './AuthContext'

const WishlistContext = createContext(null)

export function WishlistProvider({ children }) {
  const { token } = useAuth()
  const queryClient = useQueryClient()
  const navigate = useNavigate()

  const { data, isLoading } = useQuery({
    queryKey: ['wishlist', token],
    queryFn: getWishlist,
    enabled: !!token,
  })

  const items = useMemo(() => data?.data || [], [data])
  const ids = useMemo(() => new Set(items.map((product) => product._id)), [items])

  const refresh = () => queryClient.invalidateQueries({ queryKey: ['wishlist'] })
  const onError = (error) => toast.error(getErrorMessage(error))

  const addMutation = useMutation({
    mutationFn: addToWishlist,
    onSuccess: (res) => {
      toast.success(res.message || 'Product added to your wishlist')
      refresh()
    },
    onError,
  })

  const removeMutation = useMutation({
    mutationFn: removeFromWishlist,
    onSuccess: (res) => {
      toast.success(res.message || 'Product removed from your wishlist')
      refresh()
    },
    onError,
  })

  const has = (productId) => ids.has(productId)

  const add = (productId) => {
    if (!token) {
      toast.error('Please login first')
      navigate('/login')
      return
    }
    addMutation.mutate(productId)
  }

  const remove = (productId) => removeMutation.mutate(productId)

  // heart button: add if it isn't in the wishlist, remove if it is
  const toggle = (productId) => (has(productId) ? remove(productId) : add(productId))

  const value = {
    isLoading,
    items,
    count: items.length,
    has,
    add,
    remove,
    toggle,
    busyId: addMutation.isPending
      ? addMutation.variables
      : removeMutation.isPending
        ? removeMutation.variables
        : null,
  }

  return <WishlistContext.Provider value={value}>{children}</WishlistContext.Provider>
}

// eslint-disable-next-line react-refresh/only-export-components
export function useWishlist() {
  return useContext(WishlistContext)
}
