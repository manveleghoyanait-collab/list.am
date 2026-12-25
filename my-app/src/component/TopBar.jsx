export default function TopBar() {
  return (
    <div className="bg-black text-white text-[13px]">
      <div className="max-w-[1300px] mx-auto px-4 h-9 flex items-center justify-between">
        <nav className="flex items-center gap-5 overflow-x-auto whitespace-nowrap no-scrollbar">
          <a href="#" className="bg-white/15 rounded-full px-3 py-1 font-medium">Ստեղծել ձեր խանութը</a>
          <a href="#">Նույնականացում</a>
          <a href="/araqum">List Առաքում</a>
          <a href="#" className="flex items-center gap-1.5">
            List Գովազդ <span className="bg-pink-500 text-[10px] rounded-full px-1.5">նոր</span>
          </a>
        </nav>
        <div className="hidden md:flex items-center gap-5">
          <a href="/texekanq">Տեղեկանք</a>
          <a href="#">Հետադարձ կապ</a>
          <span className="w-4 h-3 bg-gradient-to-b from-red-600 via-blue-700 to-orange-400" />
        </div>
      </div>
    </div>
  )
}