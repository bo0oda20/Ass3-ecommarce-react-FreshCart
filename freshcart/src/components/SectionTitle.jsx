import { Link } from 'react-router-dom'

export default function SectionTitle({ title, linkTo, linkText = 'View all' }) {
  return (
    <div className="flex items-center justify-between mb-5">
      <h2 className="text-xl sm:text-2xl font-bold text-gray-900 border-l-4 border-main pl-3">{title}</h2>
      {linkTo && (
        <Link to={linkTo} className="text-sm font-medium text-main hover:underline">
          {linkText}
        </Link>
      )}
    </div>
  )
}
