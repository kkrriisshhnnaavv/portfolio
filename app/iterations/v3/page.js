"use client";

import React from "react";

export default function Iteration3() {
    return (
        <div className="min-h-screen bg-[#FFF]">
            {/* Background Shapes */}
            <div className="fixed inset-0 pointer-events-none overflow-hidden -z-10">
                <div className="absolute top-[10%] left-[5%] w-64 h-64 bg-[#FF6B6B] neo-border-thick rotate-12 neo-shadow-lg opacity-20"></div>
                <div className="absolute bottom-[20%] right-[10%] w-96 h-96 bg-[#4ECDC4] neo-border-thick -rotate-6 neo-shadow-xl opacity-20"></div>
                <div className="absolute top-[50%] left-[70%] w-32 h-32 bg-yellow-400 neo-border rotate-[45deg] neo-shadow opacity-20"></div>
            </div>

            <nav className="p-8 flex items-center justify-between">
                <div className="text-4xl font-black italic underline decoration-[#FF6B6B]">JANE.DOE</div>
                <div className="flex gap-8 items-center">
                    <button className="bg-black text-white px-8 py-4 font-black neo-shadow-md hover:bg-[#FF6B6B] neo-transition uppercase">Get In Touch</button>
                    <div className="h-12 w-12 bg-white neo-border flex items-center justify-center neo-shadow-sm font-black">☰</div>
                </div>
            </nav>

            <main className="px-8 mt-20">
                <div className="relative">
                    <h1 className="text-[10vw] font-black leading-[0.8] uppercase tracking-tighter">
                        <span className="text-transparent border-black" style={{ WebkitTextStroke: '3px black' }}>CREATIVE</span><br />
                        STRATEGIST<span className="text-[#FF6B6B]"> & </span><br />
                        DESIGNER
                    </h1>
                    <div className="absolute top-0 right-0 max-w-sm hidden lg:block bg-white neo-border-thick p-6 neo-shadow-lg rotate-3">
                        <p className="font-bold text-lg">
                            Currently based in New York. Helping brands tell their stories through bold visuals and unconventional layouts.
                        </p>
                    </div>
                </div>

                <section className="mt-40 grid grid-cols-1 md:grid-cols-2 gap-16 pb-32">
                    <div>
                        <div className="bg-[#4ECDC4] aspect-video neo-border-thick neo-shadow-xl relative overflow-hidden group">
                            <div className="absolute inset-0 bg-black translate-y-full group-hover:translate-y-0 transition-transform duration-500 p-8 flex flex-col justify-end text-white">
                                <h3 className="text-4xl font-black uppercase">VOGUE CAMPAIGN</h3>
                                <p className="font-bold text-xl">Photography & Art Direction</p>
                            </div>
                        </div>
                        <div className="mt-6 flex justify-between items-start">
                            <h3 className="text-3xl font-black uppercase underline decoration-4 underline-offset-4">01. VOGUE</h3>
                            <p className="text-xl font-bold uppercase tracking-widest bg-black text-white px-2">2025</p>
                        </div>
                    </div>

                    <div className="pt-20">
                        <div className="bg-[#FF6B6B] aspect-[4/5] neo-border-thick neo-shadow-xl relative overflow-hidden group">
                            <div className="absolute inset-0 bg-black translate-y-full group-hover:translate-y-0 transition-transform duration-500 p-8 flex flex-col justify-end text-white">
                                <h3 className="text-4xl font-black uppercase">NIKE BRANDING</h3>
                                <p className="font-bold text-xl">Visual Identity & UI</p>
                            </div>
                        </div>
                        <div className="mt-6 flex justify-between items-start">
                            <h3 className="text-3xl font-black uppercase underline decoration-4 underline-offset-4">02. NIKE AIR</h3>
                            <p className="text-xl font-bold uppercase tracking-widest bg-black text-white px-2">2024</p>
                        </div>
                    </div>
                </section>

                <section className="bg-black text-white -mx-8 px-8 py-40">
                    <div className="max-w-4xl">
                        <h2 className="text-7xl font-black uppercase italic mb-12">"Good design is obvious. Great design is <span className="text-[#4ECDC4] underline">transparent</span>."</h2>
                        <div className="h-2 bg-white w-full mb-12"></div>
                        <div className="grid grid-cols-2 md:grid-cols-4 gap-12">
                            <div>
                                <div className="text-4xl font-black mb-2">120+</div>
                                <p className="font-bold uppercase text-gray-400">HAPPY CLIENTS</p>
                            </div>
                            <div>
                                <div className="text-4xl font-black mb-2">8</div>
                                <p className="font-bold uppercase text-gray-400">DESIGN AWARDS</p>
                            </div>
                            <div>
                                <div className="text-4xl font-black mb-2">15k</div>
                                <p className="font-bold uppercase text-gray-400">HOURS CODING</p>
                            </div>
                            <div>
                                <div className="text-4xl font-black mb-2">99</div>
                                <p className="font-bold uppercase text-gray-400">CUPS OF COFFEE</p>
                            </div>
                        </div>
                    </div>
                </section>
            </main>

            <footer className="p-20 text-center">
                <div className="text-8xl md:text-[200px] font-black tracking-tighter opacity-10 select-none">NEXT LEVEL</div>
                <p className="font-black text-xl uppercase tracking-widest mt-[-50px]">© 2026 Jane Doe Portfolio</p>
            </footer>
        </div>
    );
}
