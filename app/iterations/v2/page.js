"use client";

import React from "react";

export default function Iteration2() {
    return (
        <div className="min-h-screen bg-[#F0F0F0] text-black font-neo selection:bg-[#A3FF12]">
            {/* Header */}
            <header className="fixed top-0 w-full z-50 p-6">
                <div className="max-w-7xl mx-auto flex justify-between items-center bg-white neo-border-thick p-4 neo-shadow">
                    <div className="text-2xl font-black bg-[#C3AFFF] px-2 neo-border">GLITCH.SAAS</div>
                    <div className="flex gap-6 font-bold uppercase text-sm">
                        <a href="#" className="hover:text-blue-600">Product</a>
                        <a href="#" className="hover:text-blue-600">Features</a>
                        <a href="#" className="hover:text-blue-600">Docs</a>
                    </div>
                    <button className="neo-border bg-[#A3FF12] px-6 py-2 font-black neo-shadow-sm neo-btn-hover neo-btn-active">
                        SIGN UP
                    </button>
                </div>
            </header>

            {/* Main Content */}
            <main className="pt-40 px-6 max-w-7xl mx-auto">
                <div className="flex flex-col items-center text-center">
                    <div className="bg-[#C3AFFF] neo-border px-4 py-1 font-bold mb-6 rotate-1">
                        V2.0 IS NOW LIVE ⚡
                    </div>
                    <h1 className="text-6xl md:text-8xl font-black mb-8 max-w-4xl tracking-tight uppercase leading-tight">
                        Stop making <span className="bg-white px-3 neo-border-thick neo-shadow mx-2 inline-block">boring</span> software.
                    </h1>
                    <p className="text-xl md:text-2xl font-bold mb-12 max-w-2xl text-gray-700">
                        A minimalist workspace that allows you to manage your team without the clutter. Pure speed, pure productivity.
                    </p>
                    <div className="flex gap-6">
                        <button className="neo-border-thick bg-black text-white px-10 py-5 font-black text-xl neo-shadow-lg neo-btn-hover neo-btn-active uppercase">
                            Start Building
                        </button>
                        <button className="neo-border-thick bg-white text-black px-10 py-5 font-black text-xl neo-shadow-lg neo-btn-hover neo-btn-active uppercase">
                            Schedule Demo
                        </button>
                    </div>
                </div>

                {/* Mockup Section */}
                <div className="mt-24 bg-white neo-border-thick neo-shadow-xl p-4 md:p-8 mb-32">
                    <div className="flex gap-2 mb-4 border-b-4 border-black pb-4">
                        <div className="w-4 h-4 rounded-full bg-red-400 neo-border"></div>
                        <div className="w-4 h-4 rounded-full bg-yellow-400 neo-border"></div>
                        <div className="w-4 h-4 rounded-full bg-green-400 neo-border"></div>
                    </div>
                    <div className="grid grid-cols-4 gap-4 h-[400px]">
                        <div className="col-span-1 border-r-4 border-black flex flex-col gap-4 pr-4">
                            <div className="h-8 bg-gray-200 neo-border"></div>
                            <div className="h-8 bg-gray-200 neo-border"></div>
                            <div className="h-8 bg-gray-200 neo-border"></div>
                            <div className="mt-auto h-12 bg-[#A3FF12] neo-border"></div>
                        </div>
                        <div className="col-span-3 grid grid-cols-3 gap-4">
                            <div className="bg-[#C3AFFF] neo-border p-4 neo-shadow">
                                <div className="font-black">TASKS</div>
                                <div className="text-4xl font-black mt-2">102</div>
                            </div>
                            <div className="bg-white neo-border p-4 neo-shadow">
                                <div className="font-black">CONVERSION</div>
                                <div className="text-4xl font-black mt-2 text-green-600">+12%</div>
                            </div>
                            <div className="bg-white neo-border p-4 neo-shadow">
                                <div className="font-black">UPTIME</div>
                                <div className="text-4xl font-black mt-2 italic font-serif">99.9%</div>
                            </div>
                            <div className="col-span-3 bg-white neo-border p-6 neo-shadow">
                                <div className="h-4 bg-gray-200 mb-2 w-3/4"></div>
                                <div className="h-4 bg-gray-200 mb-2 w-1/2"></div>
                                <div className="h-4 bg-gray-200 mb-2 w-2/3"></div>
                                <div className="h-4 bg-gray-200 w-full mb-8"></div>
                                <div className="flex justify-between items-end">
                                    <div className="flex gap-2">
                                        {[1, 2, 3, 4].map(j => <div key={j} className="w-8 h-8 rounded-full bg-black neo-border"></div>)}
                                    </div>
                                    <div className="bg-black text-white px-4 py-2 font-black">SAVE CHANGES</div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </main>

            {/* Features Grid */}
            <section className="bg-black text-white py-32 px-6">
                <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                    <div className="neo-border bg-white text-black p-8 neo-shadow-lg -rotate-2">
                        <h3 className="text-3xl font-black mb-4">DRAG & DROP</h3>
                        <p className="font-bold">Simple interface that works better than your current tools.</p>
                    </div>
                    <div className="neo-border bg-[#A3FF12] text-black p-8 neo-shadow-lg rotate-2">
                        <h3 className="text-3xl font-black mb-4">REAL-TIME</h3>
                        <p className="font-bold">Sync your data across all devices in milliseconds.</p>
                    </div>
                    <div className="neo-border bg-[#C3AFFF] text-black p-8 neo-shadow-lg -rotate-1">
                        <h3 className="text-3xl font-black mb-4">API FIRST</h3>
                        <p className="font-bold">Automate everything with our robust JSON API.</p>
                    </div>
                    <div className="neo-border bg-white text-black p-8 neo-shadow-lg rotate-1">
                        <h3 className="text-3xl font-black mb-4">ENCRYPTED</h3>
                        <p className="font-bold">Military grade encryption for your peace of mind.</p>
                    </div>
                </div>
            </section>

            <footer className="p-12 text-center bg-[#F0F0F0] font-black uppercase text-4xl italic">
                GLITCH.SAAS / 2026 / MADE WITH LOVE
            </footer>
        </div>
    );
}
