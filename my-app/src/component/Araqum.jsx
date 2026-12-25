import { useState } from "react";

const img = (name) => `/images/delivery/${name}`; 

const heroCards = [
  { file: "bear.png", price: "8 500 ֏", title: "Փափուկ արջուկ, 40 սմ", pos: "left-0 top-10 -rotate-12",url:'	https://www.list.am/img/redesign/delivery-home/guide-bear.png' },
  { file: "oil.png", price: "", title: "Շարժիչի յուղ 10W-40, 4 լ", pos: "right-0 top-0 rotate-12" },
  { file: "iphone.png", price: "749 000 ֏", title: "iPhone 18 Pro Max, 256 ԳԲ, նոր", pos: "left-1/2 top-52 -translate-x-1/2 -rotate-2 z-10" },
];

const benefits = [
  ["lock.png", "Առաքման պահին կանխիկ պետք չէ", "Վճարեք ապահով՝ պատվերը ձևակերպելիս։ Առաքիչին վճարելու կարիք չկա։"],
  ["box.png", "Որոշում եք դռան մոտ", "Բացեք ծանրոցը, քանի դեռ առաքիչը սպասում է։ Ընդունեք կամ հրաժարվեք։"],
  ["refund.png", "Գումարը կվերադարձնենք", "Հրաժարվե՞լ եք պատվերից։ Կվերադարձնենք վճարված գումարը։ Պատվերը կմնա «Իմ պատվերները» բաժնում։"],
];

const steps = [
  ["Գտեք ապրանքը", "Եթե հայտարարության մեջ տեսնում եք «Գնել հիմա» կամ «Ավելացնել զամբյուղ» կոճակը, ապրանքը կարող եք պատվիրել առաքմամբ։"],
  ["Ձևակերպեք պատվերը", ""],
  ["Հետևեք պատվերին", ""],
  ["Ստուգեք դռան մոտ", ""],
];

const rows = [
  ["truck.png", "Ապրանքի ստացում", "Պայմանավորվում եք հանդիպման ժամի ու վայրի մասին և գնում ապրանքը վերցնելու", "Առաքիչը պատվերը հասցնում է ձեր նշած հասցեով"],
  ["card.png", "Վճարում", "Կանխիկ՝ հանդիպման ժամանակ", "Վճարում եք ապահով՝ List-ում"],
  ["search.png", "Ստուգում", "Որոշել տեղում՝ առանց ետդարձի", "Ստուգել դռան մոտ, ընդունել կամ մերժել"],
  ["doc.png", "Պատմություն", "Զանգեր և հաղորդագրություններ", "Պատվերի ընթացքն ու պատմությունը՝ «Իմ պատվերներում»"],
  ["return.png", "Եթե ինչ-որ բան այն չէ", "Վերադարձի հարցը լուծում եք վաճառողի հետ", "Վերադարձի հստակ պայմաններ և List-ի աջակցություն"],
];

function Product({ file, price, title, className = "" }) {
  return (
    <div className={`rounded-3xl bg-white p-4 shadow-2xl ${className}`}>
      <img src={img(file)} alt={title} className="aspect-square w-full rounded-2xl bg-gray-100 object-contain" />
      <p className="mt-4 font-bold">{price}</p>
      <p className="truncate text-sm">{title}</p>
      <div className="mt-3 flex gap-2">
        <button className="flex-1 rounded-lg bg-violet-100 py-2 font-semibold text-violet-700">Գնել հիմա</button>
        <button aria-label="Ավելացնել զամբյուղ" className="rounded-lg bg-violet-700 px-3">🛍️</button>
      </div>
    </div>
  );
}

const h2 = "text-4xl font-extrabold md:text-6xl";

export default function Delivery() {
  const [open, setOpen] = useState(0);

  return (
    <main className="mx-auto max-w-7xl space-y-24 px-4 py-12 text-[#141416]">
      <section className="grid items-center gap-10 lg:grid-cols-2">
        <div>
          <h1 className="text-5xl font-extrabold leading-tight md:text-7xl">
            Պատվիրված՝ List-ից։ <span className="block text-violet-700">Առաքված՝ մինչև ձեր դուռը։</span>
          </h1>
          <p className="my-6 max-w-xl text-lg text-gray-600">
            Վճարեք ապահով, ընտրեք առաքման հարմար ժամային միջակայքը և ստուգեք ապրանքն առաքման պահին՝ նախքան այն ընդունելը։
          </p>
          <a href="#" className="inline-block rounded-xl bg-violet-700 px-10 py-5 font-bold text-white">
            Տեսնել առաքումով ապրանքները
          </a>
        </div>
        <div className="relative hidden h-[640px] lg:block">
          {heroCards.map((c) => (
            <Product key={c.file} {...c} className={`absolute w-72 ${c.pos}`} />
          ))}
        </div>
      </section>

      <section className="rounded-[40px] bg-[radial-gradient(circle_at_bottom_right,#3f2470,#141416_45%)] px-6 py-14 text-center text-white">
        <h2 className={h2}>Նախ ստուգեք, հետո ընդունեք</h2>
        <p className="mx-auto mt-6 max-w-2xl text-lg text-gray-200">
          Բացեք ծանրոցը, մինչ առաքիչը սպասում է։ Ընդունեք պատվերը կամ վերադարձրեք այն առաքիչին։ Ձեր գումարը մնում է List-ում, մինչև ընդունեք պատվերը։
        </p>
        <div className="mt-14 grid gap-10 md:grid-cols-3">
          {benefits.map(([file, title, text]) => (
            <div key={file}>
              <img src={img(file)} alt="" className="mx-auto h-52 object-contain" />
              <h3 className="mt-8 text-xl font-bold">{title}</h3>
              <p className="mt-2 text-gray-300">{text}</p>
            </div>
          ))}
        </div>
        <a href="#" className="mt-14 inline-block text-violet-400">Կարդալ վերադարձի քաղաքականությունը →</a>
      </section>

      <section className="grid items-center gap-16 lg:grid-cols-[7fr_5fr]">
        <div>
          <h2 className={`${h2} mb-6`}>Ինչպես<br />գնել առաքումով</h2>
          {steps.map(([title, text], i) => (
            <button
              key={title}
              onClick={() => setOpen(i)}
              className={`block w-full rounded-3xl p-6 text-left ${open === i ? "bg-violet-700 text-white" : ""}`}
            >
              <span className="flex gap-4 text-2xl font-bold">
                <b className={open === i ? "text-yellow-300" : ""}>{i + 1}</b> {title}
              </span>
              {open === i && text && <span className="mt-2 block pl-8 text-violet-100">{text}</span>}
            </button>
          ))}
        </div>
        <Product file="shoe.png" price="24 900 ֏" title="Սպորտային կոշիկներ, 41 չափս, նոր" />
      </section>

      <section>
        <h2 className={`${h2} mb-8 text-center`}>Ինչո՞ւ ընտրել List Առաքումը</h2>
        <div className="overflow-x-auto rounded-3xl border border-gray-200">
          <table className="w-full min-w-[800px] text-left">
            <thead>
              <tr className="text-xl">
                <th />
                <th className="p-7">Առանց List Առաքման</th>
                <th className="bg-violet-50 p-7 text-violet-700">List Առաքումով</th>
              </tr>
            </thead>
            <tbody>
              {rows.map(([file, name, without, withList]) => (
                <tr key={file} className="border-t border-gray-200">
                  <th className="p-7">
                    <span className="flex items-center gap-4">
                      <img src={img(file)} alt="" className="size-16 object-contain" /> {name}
                    </span>
                  </th>
                  <td className="p-7 text-gray-500">✕ &nbsp;{without}</td>
                  <td className="bg-violet-50 p-7"><span className="text-violet-700">✓</span> &nbsp;{withList}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section className="space-y-14">
        <div className="grid items-center gap-6 rounded-3xl bg-blue-50 px-10 md:grid-cols-[1fr_auto_1fr]">
          <div className="py-8">
            <h3 className="text-3xl font-bold">Ձեր հաջորդ գնորդն արդեն այստեղ է</h3>
            <p className="mt-3">Բացեք խանութ։ Վաճառեք առաքումով Երևանի տարածքում։</p>
          </div>
          <img src={img("seller.png")} alt="" className="-mt-14 h-72 object-contain" />
          <a href="#" className="my-6 justify-self-end rounded-full bg-white px-5 py-3 text-violet-800 shadow">Դառնալ վաճառող ›</a>
        </div>

        <div className="flex flex-wrap items-center gap-8 rounded-[36px] bg-[#141416] p-10 text-white">
          <img src={img("app-icon.png")} alt="List" className="size-24 rounded-2xl" />
          <div className="min-w-64 flex-1">
            <h3 className="text-3xl font-bold">Հավելվածում ավելի հարմար է</h3>
            <p className="mt-2 max-w-xl text-gray-200">
              Գնեք առաքումով, հետևեք պատվերներին և ստացեք առաքիչի հաղորդագրությունները՝ ամենը List հավելվածում։
            </p>
          </div>
          <a href="#"><img src={img("app-store.png")} alt="App Store" className="h-11" /></a>
          <a href="#"><img src={img("google-play.png")} alt="Google Play" className="h-11" /></a>
          <img src={img("qr.png")} alt="QR կոդ" className="size-36 rounded-xl bg-white p-2" />
        </div>
      </section>
    </main>
  );
}