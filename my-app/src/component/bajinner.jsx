

import { useState } from "react";
import {
  Car, Monitor, WashingMachine, House, Shirt, SprayCan, Baby, Volleyball, Dog,
  Utensils, Wrench, MonitorCog, Ellipsis, Infinity, Briefcase, FileText, ChevronRight,
} from "lucide-react";

const appliances = [
  [
    {
      title: "Լվացք և հագուստի խնամք",
      items: ["Լվացքի մեքենաներ", "Չորացման մեքենաներ", "Կարի մեքենաներ",
        "Արդուկներ և աքսեսուարներ", "Աքսեսուարներ և պահեստամասեր"],
    },
    {
      title: "Խոհանոցային տեխնիկա",
      items: ["Սառնարաններ", "Սառցարաններ", "Սպասք լվացող մեքենաներ",
        "Սալօջախներ և գազօջախներ", "Միկրոալիքային վառարաններ",
        "Սրճեփներ և սուրճի մեքենաներ", "Թեյնիկներ", "Օդաքարշ պահարաններ",
        "Այլ խոհանոցային տեխնիկա"],
    },
  ],
  [
    {
      title: "Մաքրող սարքավորումներ",
      items: ["Փոշեկուլներ", "Ռոբոտ փոշեկուլներ", "Լվացող փոշեկուլներ"],
    },
    {
      title: "Կլիմայական տեխնիկա",
      items: ["Ջեռուցման սարքավորումներ", "Օդորակիչներ", "Էլեկտրական հովհարներ",
        "Ջրատաքացուցիչներ", "Օդը մաքրող և խոնավացնող սարքեր"],
    },
    { title: "Այլ", items: [] },
  ],
];

const categories = [
  { name: "Տրանսպորտ", Icon: Car },
  { name: "Էլեկտրոնիկա", Icon: Monitor },
  { name: "Կենցաղային տեխնիկա", Icon: WashingMachine, columns: appliances },
  { name: "Տուն և այգի", Icon: House },
  { name: "Նորաձևություն և ոճ", Icon: Shirt },
  { name: "Գեղեցկություն և առողջություն", Icon: SprayCan },
  { name: "Մանկական աշխարհ", Icon: Baby },
  { name: "Հոբբի և սպորտ", Icon: Volleyball },
  { name: "Կենդանիներ", Icon: Dog },
  { name: "Մթերք և ըմպելիքներ", Icon: Utensils },
  { name: "Վերանորոգում և շինարարություն", Icon: Wrench },
  { name: "Բիզնես և սարքավորումներ", Icon: MonitorCog },
  { name: "Այլ", Icon: Ellipsis },
  { name: "Ծառայություններ", Icon: Infinity, divider: true },
  { name: "Աշխատանք", Icon: Briefcase },
  { name: "Բիզնես էջեր", Icon: FileText, divider: true },
];

export default function CategoryMenu() {
  const [active, setActive] = useState(2);
  const columns = categories[active].columns;

  return (
    <div className="category-menu">
      <ul className="category-list">
        {categories.map(({ name, Icon, divider }, i) => (
          <li key={name} className={divider ? "divider" : ""}>
            <button
              className={i === active ? "category active" : "category"}
              onMouseEnter={() => setActive(i)}
              onFocus={() => setActive(i)}
            >
              <Icon size={22} strokeWidth={1.5} />
              <span>{name}</span>
              <ChevronRight size={16} className="arrow" />
            </button>
          </li>
        ))}
      </ul>

      <div className="subcategories">
        {columns?.map((column, i) => (
          <div key={i}>
            {column.map((group) => (
              <section key={group.title}>
                <h3>{group.title}</h3>
                {group.items.map((item) => (
                  <a key={item} href="#">{item}</a>
                ))}
              </section>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}