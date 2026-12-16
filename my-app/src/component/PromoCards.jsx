export default function Card({ title, url, link = "#" }) {
  return (
    <a
      href={link}
      title={title}
      className="shrink-0 w-[106px] h-[106px] rounded-xl border border-gray-200 overflow-hidden bg-white"
    >
      {url && (
        <img src={url} alt={title} className="w-full h-full object-cover" />
      )}
    </a>
  )
}