"use client";

import React, { useLayoutEffect, useRef } from "react";
import Head from "next/head";
import gsap from "gsap";

export default function Home() {
  const containerRef = useRef(null);
  const navRef = useRef(null);
  const heroRef = useRef(null);

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      // 1. Navbar Animation (Fade down)
      gsap.from(navRef.current, {
        y: -100,
        opacity: 0,
        duration: 1,
        ease: "power3.out",
        delay: 0.2,
      });

      // 2. Hero Content Animation (Staggered fade up)
      const tl = gsap.timeline({ delay: 0.5 });

      tl.from(".hero-element", {
        y: 50,
        opacity: 0,
        duration: 0.8,
        stagger: 0.15, // Creates the delay between items
        ease: "back.out(1.7)",
      });

      // 3. Floating Button Animation (Continuous hover effect)
      gsap.to(".floating-badge", {
        y: -10,
        duration: 2,
        repeat: -1,
        yoyo: true,
        ease: "sine.inOut",
      });
    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <div
      ref={containerRef}
      className="relative min-h-screen w-full bg-[#0a0f2c] overflow-x-hidden text-white selection:bg-cyan-500 selection:text-white"
    >
      {/* Background Gradients for Depth */}
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden z-0">
        <div className="absolute top-[-20%] left-[20%] w-[500px] h-[500px] bg-blue-600/20 rounded-full blur-[100px]" />
        <div className="absolute bottom-[-10%] right-[10%] w-[400px] h-[400px] bg-cyan-600/10 rounded-full blur-[100px]" />
      </div>

      {/* --- Navbar --- */}
      <nav
        ref={navRef}
        className="fixed top-0 left-0 w-full z-50 flex items-center justify-between px-6 py-6 md:px-12 md:py-8 backdrop-blur-md bg-opacity-70 bg-[#0a0f2c]/50 border-b border-white/5"
      >
        {/* Logo */}
        <div className="text-2xl md:text-3xl font-bold tracking-tight bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent cursor-pointer">
          NebulaFinserv
        </div>

        {/* Navigation Links - Fixed spacing */}
        <ul className="hidden md:flex items-center gap-8 text-sm font-medium text-gray-300">
          {["Home", "About", "Services", "Contact"].map((item) => (
            <li key={item}>
              <a
                href={item === "Home" ? "/" : `/${item.toLowerCase()}`}
                className="hover:text-cyan-400 transition-colors duration-300 relative group"
              >
                {item}
                <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-cyan-400 transition-all duration-300 group-hover:w-full"></span>
              </a>
            </li>
          ))}
        </ul>

        {/* Mobile Menu Icon (Placeholder) */}
        <button className="md:hidden text-white">
          <svg
            className="w-6 h-6"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M4 6h16M4 12h16m-7 6h7"
            />
          </svg>
        </button>
      </nav>

      {/* --- Hero Section --- */}
      <main className="relative z-10 flex flex-col items-center justify-center min-h-screen px-4 text-center">
        {/* Badge */}
        <div className="hero-element mb-6 inline-flex items-center gap-2 rounded-full border border-cyan-500/30 bg-cyan-500/10 px-4 py-1.5 text-sm font-medium text-cyan-300">
          <span>🚀</span> Innovative Technology Solutions
        </div>

        {/* Headline - Fixed overlaps using leading-tight */}
        <h1 className="hero-element max-w-5xl text-5xl md:text-7xl font-bold tracking-tight leading-tight mb-6">
          Transform Your Business with <br className="hidden md:block" />
          <span className="bg-gradient-to-r from-cyan-400 via-blue-500 to-purple-600 bg-clip-text text-transparent">
            Cutting-Edge Technology
          </span>
        </h1>

        {/* Subheadline - Added max-width for readability */}
        <p className="hero-element max-w-2xl text-lg md:text-xl text-gray-400 mb-10 leading-relaxed">
          We deliver innovative software solutions that drive growth,
          efficiency, and digital transformation for businesses worldwide.
        </p>

        {/* CTA Buttons - Fixed alignment and spacing */}
        <div className="hero-element flex flex-col sm:flex-row items-center gap-4">
          <a href="/services" className="group relative px-8 py-3 rounded-full bg-blue-600 text-white font-semibold overflow-hidden shadow-lg shadow-blue-500/30 hover:shadow-blue-500/50 transition-all duration-300">
            <div className="absolute inset-0 w-full h-full bg-gradient-to-r from-cyan-400 to-blue-600 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
            <span className="relative z-10 flex items-center gap-2">
              Explore Services
              <svg
                className="w-4 h-4 transition-transform group-hover:translate-x-1"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M14 5l7 7m0 0l-7 7m7-7H3"
                />
              </svg>
            </span>
          </a>

          <a href="/contact" className="px-8 py-3 rounded-full border border-gray-600 text-gray-300 font-semibold hover:bg-white/5 hover:text-white hover:border-white transition-all duration-300">
            Get in Touch
          </a>
        </div>
      </main>

      {/* Floating Logo Badge (Bottom Left) */}
      <div className="floating-badge fixed bottom-8 left-8 z-50">
        <div className="w-12 h-12 flex items-center justify-center bg-black/40 backdrop-blur-md border border-white/10 rounded-full shadow-2xl cursor-pointer hover:scale-110 transition-transform duration-300">
          <span className="text-xl font-bold text-cyan-400">N</span>
        </div>
      </div>
    </div>
  );
}
