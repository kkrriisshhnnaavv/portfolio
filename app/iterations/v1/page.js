"use client";

import React from "react";

export default function Iteration1() {
    return (
        <div className="min-h-screen bg-[#FFF200] text-black font-neo p-8">
            {/* Navigation */}
            <nav className="flex justify-between items-center mb-16 neo-border-thick bg-white p-4 neo-shadow">
                <div className="text-3xl font-black tracking-tighter">NEO.AGENCY</div>
                <div className="hidden md:flex gap-8 font-bold">
                    <a href="#" className="hover:underline">WORK</a>
                    <a href="#" className="hover:underline">SERVICES</a>
                    <a href="#" className="hover:underline">ABOUT</a>
                </div>
                <button className="neo-border bg-black text-white px-6 py-2 font-bold neo-shadow-sm neo-transition neo-btn-hover neo-btn-active">
                    LET'S TALK
                </button>
            </nav>

            {/* Hero Section */}
            <main className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
                <div>
                    <h1 className="text-7xl md:text-9xl font-black leading-none mb-8 uppercase">
                        WE BUILD <span className="bg-white px-2 neo-border">BOLD</span> STUFF.
                    </h1>
                    <p className="text-xl md:text-2xl font-bold mb-8 max-w-lg">
                        A boutique digital agency pushing the boundaries of what's possible with code and design. No fluff, just pure impact.
                    </p>
                    <div className="flex gap-4">
                        <button className="neo-border-thick bg-black text-white text-xl px-10 py-5 font-black neo-shadow-lg neo-transition neo-btn-hover neo-btn-active uppercase">
                            View Our Work
                        </button>
                    </div>
                </div>

                <div className="relative">
                    <div className="w-full h-[500px] bg-white neo-border-thick neo-shadow-xl flex items-center justify-center overflow-hidden">
                        <div className="text-[200px] font-black opacity-10 absolute -rotate-12">DESIGN</div>
                        <div className="z-10 bg-[#A3FF12] neo-border-thick p-8 rotate-3 neo-shadow">
                            <h3 className="text-4xl font-black italic">100% COOL</h3>
                        </div>
                        <div className="z-10 bg-white neo-border-thick p-8 -rotate-6 absolute top-10 right-10 neo-shadow">
                            <h3 className="text-2xl font-black">FAST</h3>
                        </div>
                    </div>
                </div>
            </main>

            {/* Featured Section */}
            <section className="mt-32">
                <h2 className="text-5xl font-black mb-12 uppercase italic">Featured Projects</h2>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    {[1, 2, 3].map((i) => (
                        <div key={i} className="bg-white neo-border-thick p-6 neo-shadow-lg neo-transition hover:-translate-y-2">
                            <div className={`w-full h-48 mb-6 neo-border ${i === 1 ? 'bg-pink-400' : i === 2 ? 'bg-cyan-400' : 'bg-orange-400'}`}></div>
                            <h3 className="text-2xl font-black mb-2">PROJECT ALPHA {i}</h3>
                            <p className="font-bold text-gray-800 mb-4 text-sm">Web Design / Branding / Development</p>
                            <button className="w-full neo-border bg-white py-2 font-black neo-shadow-sm hover:bg-black hover:text-white neo-transition">
                                READ CASE STUDY
                            </button>
                        </div>
                    ))}
                </div>
            </section>

            {/* Footer */}
            <footer className="mt-32 text-center border-t-4 border-black pt-16 pb-8">
                <div className="text-4xl font-black mb-8 italic tracking-tighter uppercase underline decoration-8 underline-offset-8">
                    Ready to level up?
                </div>
                <p className="font-bold mb-12">© 2026 NEO.AGENCY — ALL RIGHTS RESERVED</p>
            </footer>
        </div>
    );
}
