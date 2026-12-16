
export default function card({title, url}) {
  return (
    <div className="rounded-2xl border border-gray-200 py-3">
        <a href="">{title}</a>
        <img src={url} alt="" />
    </div>
  )
}
