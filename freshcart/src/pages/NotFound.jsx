import { Link } from 'react-router-dom'

export default function NotFound() {
  return (
    <div className="max-w-xl mx-auto px-4 py-24 text-center">
      <p className="text-7xl font-bold text-main">404</p>
      <h1 className="text-2xl font-bold mt-4">Page not found</h1>
      <p className="text-gray-500 mt-2">The page you are looking for does not exist or was moved.</p>
      <Link to="/" className="btn-main inline-block mt-6">
        Back to home
      </Link>
    </div>
  )
}
