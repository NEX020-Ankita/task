"use client";
import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import {
  Code2,
  Smartphone,
  Cloud,
  Database,
  Cpu,
  Lock,
  Globe,
  Zap,
  ArrowRight,
} from "lucide-react";

gsap.registerPlugin(ScrollTrigger);

export default function Services() {
  const headerRef = useRef(null);
  const servicesRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        headerRef.current,
        { opacity: 0, y: 50 },
        { opacity: 1, y: 0, duration: 1, ease: "power3.out" }
      );

      gsap.fromTo(
        ".service-card",
        { opacity: 0, y: 30 },
        {
          opacity: 1,
          y: 0,
          duration: 0.8,
          stagger: 0.1,
          ease: "power3.out",
          scrollTrigger: {
            trigger: servicesRef.current,
            start: "top 85%",
          },
        }
      );
    });

    return () => ctx.revert();
  }, []);

  const services = [
    {
      icon: Code2,
      title: "Custom Software",
      desc: "Tailored solutions built with modern tech stacks.",
      features: ["Web Apps", "Enterprise ERP", "API Design", "Modernization"],
    },
    {
      icon: Smartphone,
      title: "Mobile Development",
      desc: "Native and cross-platform mobile experiences.",
      features: [
        "iOS & Android",
        "React Native",
        "Flutter",
        "App Optimization",
      ],
    },
    {
      icon: Cloud,
      title: "Cloud Solutions",
      desc: "Scalable infrastructure and migration services.",
      features: ["AWS / Azure", "Migration Strategy", "Serverless", "DevOps"],
    },
    {
      icon: Database,
      title: "Data Analytics",
      desc: "Turning raw data into actionable business intelligence.",
      features: ["Big Data", "Visual Dashboards", "Forecasting", "Warehousing"],
    },
    {
      icon: Cpu,
      title: "AI & ML",
      desc: "Intelligent automation and predictive modeling.",
      features: ["NLP Models", "Computer Vision", "Chatbots", "Automation"],
    },
    {
      icon: Lock,
      title: "Cybersecurity",
      desc: "Protecting assets with enterprise-grade security.",
      features: ["Pen Testing", "Audits", "Compliance", "Encryption"],
    },
    {
      icon: Globe,
      title: "Web Development",
      desc: "High-performance websites and web applications.",
      features: ["Next.js / React", "E-commerce", "Headless CMS", "SEO Ready"],
    },
    {
      icon: Zap,
      title: "Digital Strategy",
      desc: "Consulting to modernize business processes.",
      features: [
        "Tech Roadmap",
        "Agile Consulting",
        "Integration",
        "Workflows",
      ],
    },
  ];

  return (
    // Added w-full and overflow-x-hidden to prevent horizontal scroll issues
    <main className="w-full bg-gray-950 min-h-screen overflow-x-hidden selection:bg-blue-500/30 selection:text-blue-200">
      {/* Header - Increased Top Padding (py-32) */}
      <section
        ref={headerRef}
        className="relative py-32 lg:py-40 overflow-hidden w-full"
      >
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-full ma pointer-events-none">
          <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-blue-600/20 rounded-full blur-[100px] mix-blend-screen animate-pulse"></div>
          <div className="absolute top-1/3 right-1/4 w-96 h-96 bg-cyan-600/10 rounded-full blur-[100px] mix-blend-screen"></div>
        </div>

        {/* Centered Container */}
        <div className="max-w-7xl mx-auto px-6 lg:px-8 text-center relative z-10">
          <div className="inline-flex items-center justify-center mb-6 px-4 py-1.5 rounded-full border border-blue-500/30 bg-blue-500/10 text-blue-300 text-sm font-medium tracking-wide">
            End-to-End Solutions
          </div>
          <h1 className="text-5xl md:text-7xl font-bold mb-8 text-white tracking-tight">
            Our{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 via-cyan-400 to-teal-300">
              Services
            </span>
          </h1>
          <p className="text-xl text-gray-400 max-w-2xl mx-auto leading-relaxed">
            We engineer robust digital products and transformative experiences
            that drive business growth in the digital age.
          </p>
        </div>
      </section>

      {/* Services Grid - Increased Vertical Gap (gap-y-12) */}
      <section ref={servicesRef} className="pb-32 bg-gray-950 relative w-full">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-8 lg:gap-10 gap-y-12">
            {services.map((service, i) => (
              <div
                key={i}
                className="service-card group relative p-8 h-full min-h-[320px] rounded-2xl bg-gray-900/50 border border-gray-800 hover:border-blue-500/50 hover:bg-gray-800 transition-all duration-300 hover:-translate-y-2 hover:shadow-2xl hover:shadow-blue-900/20 flex flex-col"
              >
                <div className="flex items-start justify-between mb-6">
                  <div className="p-3 rounded-lg bg-blue-500/10 text-blue-400 group-hover:bg-blue-500 group-hover:text-white transition-colors duration-300">
                    <service.icon className="w-6 h-6" />
                  </div>
                  <div className="w-2 h-2 rounded-full bg-gray-800 group-hover:bg-blue-400 transition-colors duration-300"></div>
                </div>

                <h3 className="text-xl font-bold mb-3 text-white group-hover:text-blue-100 transition-colors">
                  {service.title}
                </h3>
                <p className="text-gray-400 text-sm mb-6 leading-relaxed flex-grow">
                  {service.desc}
                </p>

                <div className="border-t border-gray-800 pt-4 mt-auto">
                  <ul className="space-y-3">
                    {service.features.map((feature, j) => (
                      <li
                        key={j}
                        className="text-xs text-gray-500 font-medium flex items-center gap-2 group-hover:text-gray-400 transition-colors"
                      >
                        <span className="w-1.5 h-1.5 bg-cyan-500 rounded-full"></span>
                        {feature}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Process Section - Added Padding (py-32) and Spacing */}
      <section className="py-32 bg-gray-900 border-y border-gray-800 w-full">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="text-center mb-20">
            <h2 className="text-3xl md:text-5xl font-bold mb-6 text-white">
              How We <span className="text-blue-400">Work</span>
            </h2>
            <p className="text-gray-400 max-w-2xl mx-auto text-lg">
              From concept to launch, we follow a rigorous methodology.
            </p>
          </div>

          <div className="relative grid md:grid-cols-4 gap-12 text-center">
            {/* Connecting Line - Positioned better */}
            <div
              className="hidden md:block absolute top-10 left-0 w-full h-0.5 border-t-2 border-dashed border-gray-700 -z-0"
              style={{ transform: "translateY(-50%)" }}
            ></div>

            {["Discovery", "Design", "Development", "Deployment"].map(
              (step, i) => (
                <div
                  key={i}
                  className="relative z-10 flex flex-col items-center"
                >
                  <div className="w-20 h-20 bg-gray-900 border-4 border-gray-800 rounded-full flex items-center justify-center mb-6 group hover:border-blue-500 transition-colors duration-300">
                    <div className="w-16 h-16 bg-gradient-to-br from-blue-600 to-cyan-600 rounded-full flex items-center justify-center shadow-lg group-hover:scale-90 transition-transform duration-300">
                      <span className="text-2xl font-bold text-white">
                        {i + 1}
                      </span>
                    </div>
                  </div>
                  <h3 className="text-xl font-bold mb-3 text-white">{step}</h3>
                  <p className="text-gray-400 text-sm leading-relaxed px-2">
                    {i === 0 &&
                      "Analyzing requirements and defining project goals."}
                    {i === 1 &&
                      "Crafting intuitive interfaces and system architecture."}
                    {i === 2 &&
                      "Writing clean, scalable code with best practices."}
                    {i === 3 &&
                      "Launching your product and providing ongoing support."}
                  </p>
                </div>
              )
            )}
          </div>
        </div>
      </section>

      {/* CTA Section - Increased Spacing */}
  
    </main>
  );
}
