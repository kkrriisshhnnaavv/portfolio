"use client";

import React from "react";

export default function Iteration4() {
    return (
        <div className="min-h-screen bg-black text-white font-mono lowercase">
            {/* Sidebar Grid Lines */}
            <div className="fixed inset-0 grid grid-cols-12 pointer-events-none border-x border-white/10 -z-10">
                {[...Array(11)].map((_, i) => (
                    <div key={i} className="border-r border-white/10"></div>
                ))}
            </div>

            <header className="border-b-4 border-white p-6 sticky top-0 bg-black z-50">
                <div className="flex justify-between items-center max-w-[1440px] mx-auto">
                    <div className="text-3xl font-black bg-[#FF9F1C] text-black px-2 tracking-tighter">
                        mono[system]
                    </div>
                    <div className="flex gap-12 font-bold uppercase tracking-widest text-xs">
                        <a href="#" className="hover:text-[#FF9F1C]">[01] services</a>
                        <a href="#" className="hover:text-[#FF9F1C]">[02] stack</a>
                        <a href="#" className="hover:text-[#FF9F1C]">[03] contact</a>
                    </div>
                </div>
            </header>

            <main className="max-w-[1440px] mx-auto px-6">
                <section className="py-32 grid grid-cols-12 gap-6">
                    <div className="col-span-12 lg:col-span-8">
                        <h1 className="text-7xl md:text-9xl font-black italic tracking-tighter uppercase leading-[0.9] mb-12">
                            Future proof <br />
                            your <span className="text-[#FF9F1C]">digital</span> <br />
                            ecosystem.
                        </h1>
                        <div className="h-1 bg-white w-32 mb-12"></div>
                        <p className="text-2xl max-w-2xl text-gray-400 font-sans normal-case">
                            Building high-performance systems with a focus on scalability and developer experience. We don't just write code; we architect solutions.
                        </p>
                    </div>
                    <div className="col-span-12 lg:col-span-4 flex flex-col justify-center">
                        <div className="bg-[#FF9F1C] text-black p-8 neo-border-thick neo-shadow-lg rotate-2 translate-y-10">
                            <div className="text-4xl font-black uppercase mb-4 tracking-tighter">status: online</div>
                            <p className="font-bold underline text-lg">Accepting new projects for Q3 2026</p>
                            <button className="mt-8 w-full border-4 border-black bg-white p-4 font-black uppercase text-xl neo-shadow-sm hover:translate-x-1 hover:translate-y-1 hover:shadow-none transition-all">
                                initiate build
                            </button>
                        </div>
                    </div>
                </section>

                <section className="py-24 border-t-4 border-white">
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-0 border-4 border-white">
                        <div className="p-12 border-b-4 md:border-b-0 md:border-r-4 border-white hover:bg-[#FF9F1C] hover:text-black transition-colors group">
                            <span className="text-4xl font-black">01 //</span>
                            <h3 className="text-3xl font-black uppercase mt-4 mb-6">Backend Engineering</h3>
                            <p className="font-sans normal-case">Distributed systems, microservices, and database optimization.</p>
                            <div className="mt-8 text-6xl opacity-20 group-hover:opacity-100 transition-opacity">→</div>
                        </div>
                        <div className="p-12 border-b-4 md:border-b-0 md:border-r-4 border-white hover:bg-[#FF9F1C] hover:text-black transition-colors group">
                            <span className="text-4xl font-black">02 //</span>
                            <h3 className="text-3xl font-black uppercase mt-4 mb-6">Cloud Architecture</h3>
                            <p className="font-sans normal-case">AWS, GCP, Azure infrastructure as code and CI/CD pipelines.</p>
                            <div className="mt-8 text-6xl opacity-20 group-hover:opacity-100 transition-opacity">→</div>
                        </div>
                        <div className="p-12 hover:bg-[#FF9F1C] hover:text-black transition-colors group">
                            <span className="text-4xl font-black">03 //</span>
                            <h3 className="text-3xl font-black uppercase mt-4 mb-6">Frontend Systems</h3>
                            <p className="font-sans normal-case">Component libraries, complex state management, and performance.</p>
                            <div className="mt-8 text-6xl opacity-20 group-hover:opacity-100 transition-opacity">→</div>
                        </div>
                    </div>
                </section>

                <section className="py-40 flex flex-col items-center">
                    <div className="relative w-full max-w-4xl h-80 bg-white/5 border-4 border-dashed border-white flex items-center justify-center group overflow-hidden">
                        <div className="absolute inset-0 bg-[#FF9F1C] translate-x-full group-hover:translate-x-0 transition-transform duration-700"></div>
                        <span className="relative z-10 text-6xl md:text-8xl font-black uppercase italic tracking-widest group-hover:text-black transition-colors">WORK WITH US</span>
                    </div>
                </section>
            </main>

            <footer className="border-t-4 border-white p-12 bg-[#FF9F1C] text-black">
                <div className="flex flex-col md:flex-row justify-between items-end gap-12">
                    <div>
                        <div className="text-6xl font-black tracking-tighter mb-4">MONO_SYS_</div>
                        <p className="font-bold uppercase tracking-widest">EST. 2020 / BUILT FOR PERFORMANCE</p>
                    </div>
                    <div className="text-right flex flex-col gap-2 font-black uppercase">
                        <a href="#" className="hover:underline">GITHUB</a>
                        <a href="#" className="hover:underline">LINKEDIN</a>
                        <a href="#" className="hover:underline">TWITTER</a>
                    </div>
                </div>
                <div className="mt-20 pt-8 border-t-2 border-black flex justify-between text-xs font-black uppercase tracking-[0.2em]">
                    <span>VER. 4.0.2</span>
                    <span>NO COOKIES. NO TRACKING. JUST CODE.</span>
                    <span>© 2026</span>
                </div>
            </footer>
        </div>
    );
}
