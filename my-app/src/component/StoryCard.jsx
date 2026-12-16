export default function StoryCard({ title, url, bg, link = "#" }) {
  return (
    <a
      href={link}
      className="shrink-0 w-[170px] h-[220px] rounded-2xl p-[2px] bg-gradient-to-br from-blue-500 to-purple-600"
    >
      <div className={`relative w-full h-full rounded-[14px] overflow-hidden border-2 border-white ${bg}`}>
        <p className="absolute top-3 left-3 right-3 text-[14px] leading-tight font-medium text-gray-900 line-clamp-2 z-10">
          {title}
        </p>
        {url && (
          <img
            src={url}
            alt={title}
            className="absolute bottom-0 left-0 w-full h-[70%] object-cover object-top"
          />
        )}
      </div>
    </a>
  )
}