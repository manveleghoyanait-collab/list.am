const badgeStyles = {
  rose: "bg-rose-500 text-white",
  green: "bg-green-600 text-white",
  orange: "bg-orange-500 text-white",
  amber: "bg-amber-400 text-gray-900",
  dark: "bg-gray-900 text-white",
}

export default function HomeCard({
  title, url, price, details, location,
  urgent, badge, badgeColor = "rose", link = "#",
}) {
  const label = urgent ? "Շտապ" : badge
  const color = urgent ? "rose" : badgeColor

  return (
    <a href={link} className="block min-w-0">
      <div className="relative aspect-[8/7] rounded-2xl overflow-hidden bg-gray-100">
        {url && <img src={url} alt={title} className="w-full h-full object-cover" />}

        <button
          type="button"
          onClick={(e) => { e.preventDefault(); e.stopPropagation() }}
          className="absolute top-3 right-3 text-white"
          aria-label="Favorite"
        >
          <svg width="26" height="26" viewBox="0 0 24 24" fill="rgba(255,255,255,0.4)" stroke="currentColor" strokeWidth="1.5">
            <path d="M12 21s-7-4.5-9.5-9C.8 8.5 2.5 5 6 5c2 0 3.4 1 4 2.2h4C14.6 6 16 5 18 5c3.5 0 5.2 3.5 3.5 7-2.5 4.5-9.5 9-9.5 9z" />
          </svg>
        </button>

        {label && (
          <span className={`absolute bottom-3 left-3 text-sm font-semibold px-3 py-1 rounded-lg ${badgeStyles[color]}`}>
            {label}
          </span>
        )}
      </div>

      <p className="mt-3 px-1 text-lg font-bold text-gray-900">{price}</p>
      <p className="mt-1 px-1 text-gray-900 leading-snug line-clamp-2">{title}</p>
      <p className="mt-1 px-1 text-sm text-gray-500 leading-snug line-clamp-2">{details}</p>
      <p className="mt-1 px-1 text-sm text-gray-500">{location}</p>
    </a>
  )
}
