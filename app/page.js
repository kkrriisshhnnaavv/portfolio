import Link from 'next/link';

export default function Home() {
  const iterations = [
    { id: 1, name: "Digital Agency", desc: "Bright yellow, bold type, and thick shadows.", color: "bg-[#FFF200]" },
    { id: 2, name: "Soft Neon SaaS", desc: "Pastel purple and lime green grid layout.", color: "bg-[#C3AFFF]" },
    { id: 3, name: "Abstract Portfolio", desc: "Coral and sky blue with organic shapes.", color: "bg-[#FF6B6B]" },
    { id: 4, name: "Mono Tech", desc: "Black, white, and orange monospaced system.", color: "bg-[#FF9F1C]" },
    { id: 5, name: "Night Mode Party", desc: "Deep purple and neon pink dance vibe.", color: "bg-[#FF00E5]" },
  ];

  return (
    <main className="min-h-screen bg-white text-black font-neo p-8 md:p-20">
      <header className="mb-20">
        <h1 className="text-6xl md:text-8xl font-black uppercase tracking-tighter leading-none mb-4">
          Neo-Brutalist <br />Showcase
        </h1>
        <p className="text-xl md:text-2xl font-bold max-w-2xl bg-black text-white p-4 neo-shadow rotate-1 inline-block">
          5 iterations of high-impact, beautiful homepages built with Next.js and Tailwind CSS.
        </p>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12">
        {iterations.map((v) => (
          <Link
            key={v.id}
            href={`/iterations/v${v.id}`}
            className={`group neo-border-thick ${v.color} p-8 neo-shadow-lg neo-transition hover:-translate-y-2 hover:shadow-neo-xl cursor-pointer block text-black no-underline`}
          >
            <div className="flex justify-between items-start mb-12">
              <span className="text-6xl font-black italic">0{v.id}</span>
              <div className="bg-white neo-border p-2 neo-shadow-sm font-black group-hover:bg-black group-hover:text-white transition-colors">VIEW DEMO</div>
            </div>
            <h2 className="text-3xl font-black uppercase mb-4">{v.name}</h2>
            <p className="font-bold text-lg opacity-80">{v.desc}</p>
          </Link>
        ))}

        <div className="bg-black text-white p-8 neo-border-thick neo-shadow-lg -rotate-2 flex flex-col justify-center items-center text-center">
          <h2 className="text-4xl font-black italic mb-4 tracking-tighter uppercase">Which one is your favorite?</h2>
          <p className="font-bold opacity-60 uppercase tracking-widest text-sm mb-8">Neo Brutalism Design Language</p>
          <div className="w-full h-2 bg-white mb-2"></div>
          <div className="w-full h-2 bg-white/50"></div>
        </div>
      </div>

      <footer className="mt-40 pt-12 border-t-8 border-black flex justify-between font-black uppercase tracking-widest">
        <span>© 2026 NEO.SHOWCASE</span>
        <span className="italic">Built for Excellence</span>
      </footer>
    </main>
  );
}
