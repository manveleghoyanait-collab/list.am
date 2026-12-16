import HomeCard from './HomeCard'

const apartments = [
  { title: "3 սենյականոց բնակարան նորակառույց շենքում...",
    price: "650,000 ֏ ամսական",
    details: "3 սեն., 85 քմ, 7/9 հարկ",
    location: "Կենտրոն", url: "	https://img.list.am/r/163/104206163.webp" },
  { title: "2 սենյականոց բնակարան Ֆուչիկի փողոց, 1-ին...",
    price: "250,000 ֏ ամսական",
    details: "2 սեն., 38 քմ, 2/4 հարկ",
    location: "Աջափնյակ", urgent: true, url: "	https://img.list.am/r/163/104206163.webp" },
  { title: "3 սենյականոց բնակարան Մոլդովական փողոցում...",
    price: "230,000 ֏ ամսական",
    details: "3 սեն., 56 քմ, 5/5 հարկ",
    location: "Նոր Նորք", badge: "Զեղչ", badgeColor: "green", url: "	https://img.list.am/r/163/104206163.webp" },
  { title: "2 սենյականոց բնակարան Նորակառույց շենքում...",
    price: "350,000 ֏ ամսական",
    details: "2 սեն., 69 քմ, 6/12 հարկ",
    location: "Աջափնյակ", badge: "Ընտրիր ինձ", badgeColor: "orange", url: "	https://img.list.am/r/163/104206163.webp" },
  { title: "1 սենյականոց բնակարան Նալբանդյան փողոցում...",
    price: "200,000 ֏ ամսական",
    details: "1 սեն., 20 քմ, 4/4 հարկ",
    location: "Կենտրոն", badge: "Թեժ առաջարկ", badgeColor: "amber", url: "	https://img.list.am/r/163/104206163.webp" },
      { title: "3 սենյականոց բնակարան նորակառույց շենքում...",
    price: "650,000 ֏ ամսական",
    details: "3 սեն., 85 քմ, 7/9 հարկ",
    location: "Կենտրոն", url: "	https://img.list.am/r/900/104758900.webp" },
  { title: "2 սենյականոց բնակարան Ֆուչիկի փողոց, 1-ին...",
    price: "250,000 ֏ ամսական",
    details: "2 սեն., 38 քմ, 2/4 հարկ",
    location: "Աջափնյակ", urgent: true, url: "	https://img.list.am/r/900/104758900.webp" },
  { title: "3 սենյականոց բնակարան Մոլդովական փողոցում...",
    price: "230,000 ֏ ամսական",
    details: "3 սեն., 56 քմ, 5/5 հարկ",
    location: "Նոր Նորք", badge: "Զեղչ", badgeColor: "green", url: "	https://img.list.am/r/900/104758900.webp" },
  { title: "2 սենյականոց բնակարան Նորակառույց շենքում...",
    price: "350,000 ֏ ամսական",
    details: "2 սեն., 69 քմ, 6/12 հարկ",
    location: "Աջափնյակ", badge: "Ընտրիր ինձ", badgeColor: "orange", url: "	https://img.list.am/r/900/104758900.webp" },
  { title: "1 սենյականոց բնակարան Նալբանդյան փողոցում...",
    price: "200,000 ֏ ամսական",
    details: "1 սեն., 20 քմ, 4/4 հարկ",
    location: "Կենտրոն", badge: "Թեժ առաջարկ", badgeColor: "amber", url: "https://img.list.am/r/900/104758900.webp" },
  
]

export default function Home() {
  return (
    <section>
      <a href="#" className="flex items-center gap-3 mb-4 text-gray-900">
        <h2 className="text-2xl font-bold">Բնակարանների երկարաժամկետ վարձակալություն</h2>
        <span className="text-xl text-gray-400">›</span>
      </a>

      <div className="grid grid-cols-5 gap-x-4 gap-y-10">
        {apartments.map((a, i) => (
          <HomeCard key={i} {...a} />
        ))}
      </div>
    </section>
  )
}