import ProductCard from './ProductCard'

const products = [
  { title: "Օղի թորելու ապարատ 50 լիտր",
     url: "	https://img.list.am/r/195/98728195.webp", price: 220000 },
  { title: "Ջերմակայուն Պոմպ Ներժավից", 
    url: "https://img.list.am/r/918/84483918.webp",
     price: 30000 },
  { title: "HP OMEN 25L խաղային համակարգիչ, Ryzen 7 ...", 
    url: "https://img.list.am/r/743/104881743.webp",
     price: 310000 },
  { title: "Internet LAN Cable Cat5 Cat6 Cat7 Cat8 FTP ...",
     url: "https://img.list.am/r/186/98791186.webp",
      price: 85 },
  { title: 'ZELLER (Germany) TV Wall Mounts 15"–100" տարբեր ...', 
    url: "https://img.list.am/r/021/99353021.webp",
     price: 2600, oldPrice: 2800, discount: 7 },
]

export default function Promo() {
  return (
    <section className="rounded-3xl p-8 text-white bg-gradient-to-br from-[#2b1640] to-[#4b2f6e]">
      <div className="flex items-start justify-between mb-5">
        <div>
          <h2 className="text-3xl font-bold">Գնել առաքումով</h2>
          <p className="mt-2 text-white/80">List-ի վաճառողներից՝ առաքմամբ մինչև ձեր դուռ։</p>
        </div>

        <a href="#"className="flex items-center gap-2 px-5 py-3 rounded-xl bg-white/15 hover:bg-white/25 font-medium">
          Տեսնել բոլորը <span>›</span>
        </a>
      </div>

      <div className="grid grid-cols-5 gap-5">
        {products.map((p, i) => (
          <ProductCard key={i} {...p} />
        ))}
      </div>
    </section>
  )
}