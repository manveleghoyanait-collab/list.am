import { useState } from "react";
import {
  House, Car, Monitor, WashingMachine, Sprout, Shirt, SprayCan, Baby,
  Volleyball, Dog, Utensils, Wrench, Presentation, Ellipsis,
  Infinity as InfinityIcon, Briefcase, ChevronRight,
} from "lucide-react";


const categories = [
  { name: "Անշարժ գույք", Icon: House },
  { name: "Տրանսպորտ", Icon: Car, divider: true },
  { name: "Էլեկտրոնիկա", Icon: Monitor },
  {
    name: "Կենցաղային տեխնիկա",
    Icon: WashingMachine,
   
    columns: [
      [
        {
          title: "Լվացք և հագուստի խնամք",
          links: ["Լվացքի մեքենաներ", "Չորացման մեքենաներ", "Կարի մեքենաներ", "Արդուկներ և աքսեսուարներ", "Աքսեսուարներ և պահեստամասեր"],
        },
        {
          title: "Խոհանոցային տեխնիկա",
          links: ["Սառնարաններ", "Սառցարաններ", "Սպասք լվացող մեքենաներ", "Սալօջախներ և գազօջախներ", "Միկրոալիքային վառարաններ", "Սրճեփներ և սուրճի մեքենաներ", "Թեյնիկներ", "Օդաքարշ պահարաններ", "Այլ խոհանոցային տեխնիկա"],
        },
      ],
      [
        {
          title: "Մաքրող սարքավորումներ",
          links: ["Փոշեկուլներ", "Ռոբոտ փոշեկուլներ", "Լվացող փոշեկուլներ"],
        },
        {
          title: "Կլիմայական տեխնիկա",
          links: ["Ջեռուցման սարքավորումներ", "Օդորակիչներ", "Էլեկտրական հովհարներ", "Ջրատաքացուցիչներ", "Օդը մաքրող և խոնավացնող սարքեր"],
        },
        { title: "Այլ", links: [] },
      ],
    ],
  },
  { name: "Տուն և այգի", Icon: Sprout },
  { name: "Նորաձևություն և ոճ", Icon: Shirt },
  { name: "Գեղեցկություն և առողջություն", Icon: SprayCan },
  { name: "Մանկական աշխարհ", Icon: Baby },
  { name: "Հոբբի և սպորտ", Icon: Volleyball },
  { name: "Կենդանիներ", Icon: Dog },
  { name: "Մթերք և ըմպելիքներ", Icon: Utensils },
  { name: "Վերանորոգում և շինարարություն", Icon: Wrench },
  { name: "Բիզնես և սարքավորումներ", Icon: Presentation },
  { name: "Այլ", Icon: Ellipsis, divider: true },
  { name: "Ծառայություններ", Icon: InfinityIcon },
  { name: "Աշխատանք", Icon: Briefcase },
];

export default function CategoryMenu() {
  const [active, setActive] = useState(3);
  const columns = categories[active].columns ?? [];

  return (
    <div className="flex w-full max-w-[1050px] bg-white text-[#36393f]">
      <ul className="w-[363px] shrink-0 border-r border-gray-100 px-3">
        {categories.map(({ name, Icon, divider }, i) => (
          <li key={name} className={divider ? "border-b border-gray-100" : ""}>
            <button
              type="button"
              onMouseEnter={() => setActive(i)}
              onFocus={() => setActive(i)}
              onClick={() => setActive(i)}
              className={`flex h-[50px] w-full cursor-pointer items-center gap-3.5 rounded-xl px-3 text-left text-lg ${
                active === i ? "bg-[#eaf4fe] text-[#0066cc]" : ""
              }`}
            >
              <Icon size={24} strokeWidth={1.5} className="shrink-0" />
              <span className="flex-1 truncate">{name}</span>
              <ChevronRight size={16} className="shrink-0 text-gray-300" />
            </button>
          </li>
        ))}
      </ul>

      <div className="grid flex-1 grid-cols-2 content-start gap-x-6 px-6 pt-7">
        {columns.map((groups, i) => (
          <div key={i} className="space-y-9">
            {groups.map((group) => (
              <section key={group.title}>
                <h3 className="mb-2 text-xl font-bold">{group.title}</h3>
                <ul>
                  {group.links.map((link) => (
                    <li key={link}>
                      <a href="#" className="block py-1 text-lg leading-[27px] hover:text-[#0066cc]">
                        {link}
                      </a>
                    </li>
                  ))}
                </ul>
              </section>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}