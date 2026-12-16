import StoryCard from './StoryCard'

const stories = [
  { title: "Ձեր անվտանգությունը",
     url: "https://sa.list.am/product-stories/4_card_1797150652_44911756.webp", 
     bg: "bg-red-200" },
  { title: "Որտեղ նշել Ամանորը",
     url: "https://sa.list.am/product-stories/9_card_1797150718_49127868.webp", 
     bg: "bg-sky-200" },
  { title: "Նոյնականացում"
    , url: "	https://sa.list.am/product-stories/3_card_1797150662_97362836.webp", bg:
     "bg-green-200" },
  { title: "Ամանորյա ապրանքներ"
    , url: "https://sa.list.am/product-stories/10_card_1797150699_72150372.webp",
     bg: "bg-blue-200" },
  { title: "Ինչպես վաճառել List-ում", 
    url: "	https://sa.list.am/product-stories/7_card_1797150674_73757119.webp",
         bg: "bg-orange-200" },
  { title: "Զարգացրեք ձեր բիզնեսը",
     url: "https://sa.list.am/product-stories/6_card_1797150686_19528533.webp",
      bg: "bg-purple-300" },
]

export default function Stories() {
  return (
    <div className="flex gap-15 overflow-x-auto">
      {stories.map((el, i) => (
        <StoryCard key={i} title={el.title} url={el.url} bg={el.bg} />
      ))}
    </div>
  )
}