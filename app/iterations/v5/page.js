"use client";

import React from "react";

export default function Iteration5() {
    return (
        <div className="min-h-screen bg-[#0E0B16] text-[#E7DFDD] font-neo overflow-x-hidden">
            {/* Dynamic Background */}
            <div className="fixed inset-0 -z-10 bg-[radial-gradient(circle_at_50%_50%,#4717F6_0%,#0E0B16_100%)] opacity-30"></div>

            <header className="p-8 flex justify-between items-center relative z-10">
                <div className="text-4xl font-black tracking-widest text-[#A239CA] neo-border-thick bg-black px-4 py-2 neo-shadow">
                    PULSE
                </div>
                <div className="flex bg-[#E7DFDD] text-black neo-border font-black p-1 neo-shadow">
                    <button className="px-6 py-2 bg-black text-white">EN</button>
                    <button className="px-6 py-2 hover:bg-black hover:text-white transition-colors">DE</button>
                </div>
            </header>

            <main className="relative z-10 px-8 pt-20">
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
                    <div className="lg:col-span-7">
                        <h1 className="text-[12vw] font-black leading-[0.8] uppercase italic mb-12">
                            <span className="text-[#FF00E5] drop-shadow-[4px_4px_0_#FFF]">BEAT</span> <br />
                            <span className="ml-[10vw]">DRIVES</span> <br />
                            <span className="text-[#00F0FF] drop-shadow-[4px_4px_0_#A239CA]">REALITY</span>
                        </h1>
                        <div className="bg-[#A239CA] neo-border-thick p-8 neo-shadow-xl max-w-xl -rotate-2">
                            <p className="text-2xl font-black uppercase text-black">
                                Berlin's underground audio-visual experience. immersive, loud, and unapologetically bold.
                            </p>
                        </div>
                    </div>

                    <div className="lg:col-span-5 flex flex-col items-center justify-center">
                        <div className="relative group">
                            <div className="w-80 h-80 bg-[#00F0FF] rounded-full neo-border-thick neo-shadow-xl animate-pulse"></div>
                            <div className="absolute inset-0 flex items-center justify-center">
                                <button className="w-64 h-64 bg-[#FF00E5] neo-border-thick rounded-none rotate-45 group-hover:rotate-90 transition-transform duration-500 neo-shadow-lg flex items-center justify-center">
                                    <span className="-rotate-45 group-hover:-rotate-90 transition-transform duration-500 text-4xl font-black text-black">GET PASS</span>
                                </button>
                            </div>
                        </div>
                    </div>
                </div>

                <section className="mt-40">
                    <div className="flex items-center gap-8 mb-16 overflow-hidden bg-black py-4 border-y-4 border-[#00F0FF]">
                        {[...Array(10)].map((_, i) => (
                            <span key={i} className="text-4xl font-black whitespace-nowrap text-[#00F0FF] opacity-50 uppercase animate-marquee">
                                • LINEUP 2026 • THE FUTURE IS NOW
                            </span>
                        ))}
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-32">
                        {[
                            { name: 'HYPER.SONIC', color: '#FF00E5', time: '22:00' },
                            { name: 'NEON.GRAVE', color: '#00F0FF', time: '00:00' },
                            { name: 'SYNTH.LORD', color: '#A239CA', time: '02:00' },
                            { name: 'VOID.RAY', color: '#FFF200', time: '04:00' },
                        ].map((artist, i) => (
                            <div key={i} className="bg-black neo-border-thick p-6 neo-shadow-lg group hover:-translate-y-4 transition-transform border-[#E7DFDD]">
                                <div className="h-64 bg-gray-900 mb-6 neo-border overflow-hidden relative">
                                    <div className="absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-black to-transparent"></div>
                                    <div className={`w-full h-full opacity-30 group-hover:opacity-100 transition-opacity`} style={{ backgroundColor: artist.color }}></div>
                                </div>
                                <h3 className="text-3xl font-black mb-2" style={{ color: artist.color }}>{artist.name}</h3>
                                <p className="text-xl font-bold">{artist.time} // MAIN STAGE</p>
                            </div>
                        ))}
                    </div>
                </section>
            </main>

            <footer className="bg-[#FF00E5] text-black p-20">
                <div className="max-w-[1440px] mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-20">
                    <div>
                        <h4 className="text-4xl font-black mb-8 uppercase underline decoration-4 underline-offset-8">location</h4>
                        <p className="text-2xl font-black uppercase">industrial district v.4<br />berlin, de // 10243</p>
                    </div>
                    <div>
                        <h4 className="text-4xl font-black mb-8 uppercase underline decoration-4 underline-offset-8">contact</h4>
                        <p className="text-2xl font-black uppercase">hello@pulse.berlin<br />+49 123 456 789</p>
                    </div>
                    <div className="flex flex-col gap-4">
                        <button className="bg-black text-white p-4 font-black text-xl neo-shadow-sm hover:shadow-none translate-x-[-4px] translate-y-[-4px] transition-all active:translate-x-0 active:translate-y-0">NEWSLETTER</button>
                        <button className="bg-white text-black p-4 font-black text-xl neo-shadow-sm hover:shadow-none translate-x-[-4px] translate-y-[-4px] transition-all active:translate-x-0 active:translate-y-0">INSTAGRAM</button>
                    </div>
                </div>
                <div className="mt-32 border-t-8 border-black pt-8 flex justify-between items-center font-black italic text-2xl uppercase">
                    <span>PULSE_05</span>
                    <span className="text-6xl tracking-tighter">DARK_NEO_MODE</span>
                </div>
            </footer>

            <style jsx>{`
        @keyframes marquee {
          0% { transform: translateX(0); }
          100% { transform: translateX(-50%); }
        }
        .animate-marquee {
          animation: marquee 20s linear infinite;
        }
      `}</style>
        </div>
    );
}
