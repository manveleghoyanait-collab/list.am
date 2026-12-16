import Card from './categorycard'

let x = [
    {   
        title:"Անշարժ գույք",
        url:"https://www.list.am/img/redesign/home/tiles/new-year/real-estate.webp"
    },
     {   
        title:"Տրանսպորտ",
        url:"https://www.list.am/img/redesign/home/tiles/new-year/vehicles.webp"
    },
     {   
        title:"Պահեստամասեր և աքսեսուարներ",
        url:"https://www.list.am/img/redesign/home/tiles/new-year/autoparts-2.webp"
    },
      {   
        title:"Էլեկտրոնիկա",
        url:"https://www.list.am/img/redesign/home/tiles/new-year/electronics-2.webp"
    },{   
        title:"Աշխատանք",
        url:"https://www.list.am/img/redesign/home/tiles/new-year/jobs.webp"
    },
]
export default function category() {
  return (
    <div className='flex gap-4 '>
        {
            x.map((el, i)=><Card title={el.title} url={el.url} key={i}/>)
        }
    </div>
  )
}
