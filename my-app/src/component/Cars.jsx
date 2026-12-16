import CarCard from './CarCard'

const cars = [
  { title: "Jeep Wrangler, 3.6 լ, լիաքարշ, 2021 թ.",
     price: "$50,000", details: "2021 թ., 57,000 կմ, Բենզին, Unlimited Rubicon 4WD",
      location: "Քանաքեռ-Զեյթուն", urgent: true,
       url: "https://img.list.am/r/410/102850410.webp" },
  { title: "Zeekr 8X, 2.0 լ, հիբրիդ, լիաքարշ, 2026 թ.",
     price: "38,000,000 ֏", details: "2026 թ., 6000 կմ, Հիբրիդ, PHEV 2.0 DHT 70 kWh Ultra",
      location: "Կենտրոն",
       url: "https://img.list.am/r/410/102850410.webp" },
  { title: "Mercedes-Benz GLE-Class, 3.5 լ, լիաքարշ, 2016 թ.",
     price: "$25,500", details: "2016 թ., 165,000 կմ, Բենզին", 
     location: "Արզնի", urgent: true,
      url: "https://img.list.am/r/410/102850410.webp" },
  { title: "BMW 7 Series, 3.0 լ, 2023 թ.",
     price: "$71,900", 
     details: "2023 թ., 17,000 մղոն, Բենզին", 
     location: "Արաբկիր",
      url: "https://img.list.am/r/410/102850410.webp" },
  { title: "Chevrolet Volt, էլեկտրական, 2016 թ.", 
    price: "$9,200",
     details: "2016 թ., 97,500 մղոն, էլեկտրական", 
     location: "Գորիս",
      urgent: true,
       url: "https://img.list.am/r/410/102850410.webp" },
  { title: "Jeep Wrangler, 2.0 լ, լիաքարշ, 2022 թ.", price: "$37,500", 
    details: "2022 թ., 64,600 կմ, Բենզին, Sahara",
     location: "Նոր Նորք",
      url: "https://img.list.am/r/391/104257391.webp" },
  { title: "Mercedes-Benz S-Class կուպե, 4.7 լ, լիաքարշ, 2017 թ.",
     price: "$50,500", 
     details: "2017 թ., 110,000 կմ, Բենզին", 
     location: "Կենտրոն",
      urgent: true,
       url: "https://img.list.am/r/391/104257391.webp" },
  { title: "Kia Optima, 2.4 լ, 2019 թ.",
     price: "$13,900", 
     details: "2019 թ., 53,000 մղոն, Բենզին",
      location: "Արաբկիր",
       url: "https://img.list.am/r/391/104257391.webp" },
  { title: "Porsche Cayenne Coupe, 3.0 լ, լիաքարշ, 2022 թ.",
     price: "$77,000", 
     details: "2022 թ., 57,000 կմ, Բենզին, Platinum Edition",
      location: "Ավան", 
      url: "https://img.list.am/r/391/104257391.webp" },
  { title: "Changan Deepal S05, 1.5 լ, հիբրիդ, 2026 թ.",
     price: "8,800,000 ֏",
      details: "2026 թ., 35 կմ, Հիբրիդ",
       location: "Ավան", 
       url: "https://img.list.am/r/391/104257391.webp" },
       { title: "Changan Deepal SL03, 1.5 լ, հիբրիդ, 2025 թ.", 
        price: "8,350,000 ֏", 
        details: "2025 թ., Հիբրիդ, Extended Range 1.5 Elite",
         location: "Երեբունի",
          badge: "Սև ուրբաթ",
           badgeColor: "dark",
            url: "https://img.list.am/r/588/104447588.webp" },
  { title: "Great Wall / GWM Tank 400, 2.0 լ, հիբրիդ, լիաքարշ, 2026 թ.",
     price: "26,900,000 ֏",
      details: "2026 թ., Հիբրիդ", 
     location: "Արաբկիր",
      url: "https://img.list.am/r/588/104447588.webp" },
  { title: "Changan Deepal S07, 1.5 լ, հիբրիդ, 2025 թ.", 
    price: "$31,000", 
    details: "2025 թ., Հիբրիդ, Extended Range 1.5 230 Ultra Huawei Qiankun Laser", 
    location: "Նոր Նորք", 
    url: "https://img.list.am/r/588/104447588.webp" },
  { title: "LiXiang L9, 1.5 լ, հիբրիդ, լիաքարշ, 2026 թ., կանաչ",
     price: "48,860,000 ֏",
      details: "2026 թ., Հիբրիդ, SSR Livis", 
      location: "Արաբկիր",
       url: "https://img.list.am/r/588/104447588.webp" },
      { title: "Great Wall / GWM Tank 400, 2.0 լ, հիբրիդ, լիաքարշ, 2026 թ.",
     price: "26,900,000 ֏",
      details: "2026 թ., Հիբրիդ", 
     location: "Արաբկիր", 
     url: "https://img.list.am/r/588/104447588.webp" },
  
  
]



export default function Cars() {
  return (
    <section>
      <a href="#" className="flex items-center gap-3 mb-4 text-gray-900">
        <h2 className="text-2xl font-bold">Վազքով մեքենաներ</h2>
        <span className="text-xl text-gray-400">›</span>
      </a>

      <div className="grid grid-cols-5 gap-x-4 gap-y-10">
        {cars.map((c, i) => (
          <CarCard key={i} {...c} />
        ))}
      </div>
    </section>
  )
}