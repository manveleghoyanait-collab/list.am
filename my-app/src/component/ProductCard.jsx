export default function ProductCard({ title, url, price, oldPrice, discount, link = "#" }) {
  return (
    <a href={link} className="block min-w-0">
      
      <div className="relative aspect-square rounded-2xl overflow-hidden bg-white">
        {url && <img src={url} alt={title} className="w-full h-full object-cover" />}

        {/* discount */}
        {discount && (
          <span className="absolute top-3 left-3 bg-rose-500 text-white text-xs font-semibold px-2 py-0.5 rounded-full">
            −{discount}%
          </span>
        )}

       
        <button
          type="button"
          onClick={(e) => e.preventDefault()}
          className="absolute top-3 right-3 text-white/90 hover:text-rose-500"
          aria-label="Favorite"
        >
          <svg width="26" height="26" viewBox="0 0 24 24" fill="rgba(255,255,255,0.7)" stroke="currentColor" strokeWidth="1.5">
            <path d="M12 21s-7-4.5-9.5-9C.8 8.5 2.5 5 6 5c2 0 3.4 1 4 2.2h4C14.6 6 16 5 18 5c3.5 0 5.2 3.5 3.5 7-2.5 4.5-9.5 9-9.5 9z" />
          </svg>
        </button>

       
        <button
          type="button"
          onClick={(e) => e.preventDefault()}
          className="absolute bottom-0 right-0 w-14 h-14 rounded-2xl bg-white flex items-center justify-center text-purple-500 shadow"
          aria-label="Add to cart"
        >
          <svg width="26" height="26" viewBox="0 0 24 24" fill="currentColor">
            <path d="M3 10h18l-1.6 9a2 2 0 0 1-2 1.6H6.6a2 2 0 0 1-2-1.6L3 10zm4.2-1.5 3-5 1.4.9-2.7 4.1H7.2zm9.6 0h-1.7L12.4 4.4l1.4-.9 3 5z" />
          </svg>
        </button>
      </div>

      
      <div className="mt-3 flex items-baseline gap-2">
        <span className="text-lg font-bold text-white">{price.toLocaleString("en-US")} ֏</span>
        {oldPrice && (
          <span className="text-sm text-white/50 line-through">{oldPrice.toLocaleString("en-US")} ֏</span>
        )}
      </div>

    
      <p className="mt-1 text-white/90 leading-snug line-clamp-2">{title}</p>
    </a>
  )
}