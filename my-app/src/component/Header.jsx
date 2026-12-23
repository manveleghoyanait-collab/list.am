import {Link} from 'react-dom'

export default function Header() {
  return (
    <header className="sticky top-0 z-20 bg-[var(--bg)]">
      <div className="max-w-[1300px] mx-auto px-4 py-3 flex items-center gap-3">
        <a href="#" className="flex items-center gap-1.5 shrink-0">
          <span className="w-11 h-11 rounded-full bg-[var(--brand)] grid place-items-center text-white text-xl">✿</span>
          <span className="text-4xl font-light tracking-tight">list</span>
        </a>
        <div className="flex-1 flex items-center gap-3 ml-2">
         <a href="/bajinner"> <button className="hidden md:flex items-center gap-2 h-12 px-5 rounded-xl bg-blue-50 text-[var(--brand)] font-semibold">
            <span>≡</span> Բաժիններ
          </button></a>
          <div className="flex-1 h-12 rounded-xl flex items-center px-4 gap-3 bg-[var(--soft)]">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="text-gray-400">
              <circle cx="11" cy="11" r="7" /><path d="m20 20-4-4" />
            </svg>
            <input className="bg-transparent outline-none flex-1 min-w-0" placeholder="Որոնում" />
            <svg width="22" height="22" viewBox="0 0 24 24" fill="#1677ff"><path d="M4 7h3l2-2h6l2 2h3v12H4z" /></svg>
          </div>
        </div>
        <button aria-label="Զամբյուղ" className="text-2xl">🧺</button>
        <a href="/login"><button className="hidden sm:block border border-[var(--brand)] text-[var(--brand)] rounded-full px-5 h-10 font-medium">Մուտք</button>
        </a>
        <button className="hidden sm:block bg-[var(--brand)] text-white rounded-full px-5 h-10 font-medium whitespace-nowrap">
          Տեղադրել հայտարարություն
        </button>
      </div>
    </header>
  )
}  