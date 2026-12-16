import Card from './PromoCards'

const promos = [
  { title: "", url: "https://upa.list.am/9466.jpg" },
  { title: "Carget", url: "	https://upa.list.am/22707.jpg" },
  { title: "WebForge", url: "	https://upa.list.am/27092.jpg" },
  { title: "Darakashar", url: "https://upa.list.am/14971.jpg" },
  { title: "Studio", url: "https://upa.list.am/18363.jpg" },
  { title: "Shop 1", url: "	https://upa.list.am/25971.jpg" },
  { title: "Shop 2", url: "https://upa.list.am/23652.jpg" },
  { title: "Service", url: "https://upa.list.am/21740.jpg" },
]

export default function Promo() {
  return (
    <section className="bg-white rounded-3xl shadow-lg p-6">
      <a href="#" className="flex items-center gap-3 mb-5">
        <h2 className="text-2xl font-bold">Բիզնես էջեր</h2>
        <span className="text-xl">›</span>
      </a>

      <div className="flex gap-10 overflow-x-auto">
        {promos.map((el, i) => (
          <Card key={i} title={el.title} url={el.url} />
        ))}
      </div>
    </section>
  )
}