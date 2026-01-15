'use client'
import { useEffect, useRef } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { Target, Eye, Heart, Users, Award, Lightbulb } from 'lucide-react'

gsap.registerPlugin(ScrollTrigger)

export default function About() {
  const headerRef = useRef(null)
  const contentRef = useRef(null)

  useEffect(() => {
    gsap.fromTo(headerRef.current,
      { opacity: 0, y: 50 },
      { opacity: 1, y: 0, duration: 1 }
    )

    gsap.fromTo('.about-card',
      { opacity: 0, x: -50 },
      { opacity: 1, x: 0, duration: 0.8, stagger: 0.2, scrollTrigger: {
        trigger: contentRef.current,
        start: 'top 80%'
      }}
    )
  }, [])

  const values = [
    { icon: Target, title: 'Our Mission', desc: 'To empower businesses with innovative technology solutions that drive digital transformation and sustainable growth in an ever-evolving digital landscape.' },
    { icon: Eye, title: 'Our Vision', desc: 'To be the leading technology partner recognized globally for delivering cutting-edge solutions that shape the future of business innovation.' },
    { icon: Heart, title: 'Our Values', desc: 'Innovation, integrity, excellence, and client success are at the core of everything we do. We believe in building lasting partnerships.' },
    { icon: Lightbulb, title: 'Innovation First', desc: 'We stay ahead of technology trends, continuously learning and adapting to provide the most advanced solutions to our clients.' },
    { icon: Award, title: 'Quality Driven', desc: 'We maintain the highest standards in code quality, security, and performance, ensuring every project exceeds expectations.' },
    { icon: Users, title: 'Expert Team', desc: 'Our team of 50+ skilled developers, designers, and strategists brings decades of combined experience in cutting-edge technologies.' }
  ]

  return (
    <main className="pt-20 bg-gray-900 overflow-x-hidden">
      {/* Header */}
      <section ref={headerRef} className="py-20 bg-gradient-to-br from-gray-900 via-blue-900 to-gray-900 relative overflow-hidden">
        <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA2MCA2MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxnIGZpbGw9IiMyNTYzZWIiIGZpbGwtb3BhY2l0eT0iMC4wNSI+PHBhdGggZD0iTTM2IDM0djItaDJ2LTJoLTJ6bTAtNHYyaDJ2LTJoLTJ6Ii8+PC9nPjwvZz48L3N2Zz4=')] opacity-20"></div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
          <h1 className="text-5xl md:text-6xl font-bold mb-6 text-white">
            About <span className="bg-gradient-to-r from-blue-400 to-cyan-400 bg-clip-text text-transparent">NebulaFinserv</span>
          </h1>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto">
            Pioneering technology solutions since 2010, transforming businesses through innovation
          </p>
        </div>
      </section>

      {/* Story Section */}
      <section className="py-20 bg-gray-900">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-4xl font-bold mb-6 text-white">
                Our <span className="bg-gradient-to-r from-blue-400 to-cyan-400 bg-clip-text text-transparent">Story</span>
              </h2>
              <p className="text-gray-400 mb-4 leading-relaxed">
                Founded in 2010, NebulaFinserv began as a small team of passionate developers with a vision to revolutionize how businesses leverage technology. Today, we've grown into a full-service technology company serving clients across the globe.
              </p>
              <p className="text-gray-400 mb-4 leading-relaxed">
                We specialize in custom software development, mobile applications, cloud solutions, and AI-powered innovations. Our commitment to excellence and cutting-edge technology has made us a trusted partner for businesses of all sizes.
              </p>
              <p className="text-gray-400 leading-relaxed">
                With over 500 successful projects delivered and a 98% client satisfaction rate, we continue to push the boundaries of what's possible in technology.
              </p>
            </div>
            <div className="bg-gradient-to-br from-blue-500/10 to-cyan-500/10 border border-blue-500/20 rounded-2xl p-12 text-center">
              <div className="text-6xl font-bold bg-gradient-to-r from-blue-400 to-cyan-400 bg-clip-text text-transparent mb-2">13+</div>
              <div className="text-xl text-gray-300 mb-8">Years of Excellence</div>
              <div className="grid grid-cols-2 gap-6 text-center">
                <div>
                  <div className="text-3xl font-bold text-blue-400">500+</div>
                  <div className="text-sm text-gray-400">Projects</div>
                </div>
                <div>
                  <div className="text-3xl font-bold text-cyan-400">200+</div>
                  <div className="text-sm text-gray-400">Clients</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section ref={contentRef} className="py-20 bg-gray-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold mb-4 text-white">
              What <span className="bg-gradient-to-r from-blue-400 to-cyan-400 bg-clip-text text-transparent">Drives Us</span>
            </h2>
            <p className="text-gray-400">The principles that guide our work and relationships</p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {values.map((value, i) => (
              <div key={i} className="about-card p-8 rounded-xl bg-gray-900 border border-gray-700 hover:border-blue-500/50 card-hover group">
                <div className="bg-gradient-to-br from-blue-500/10 to-cyan-500/10 w-14 h-14 rounded-lg flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                  <value.icon className="w-7 h-7 text-blue-400" />
                </div>
                <h3 className="text-xl font-bold mb-4 text-white">{value.title}</h3>
                <p className="text-gray-400 leading-relaxed">{value.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-gradient-to-br from-blue-600 via-cyan-600 to-blue-700 relative overflow-hidden">
        <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA2MCA2MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxnIGZpbGw9IiNmZmZmZmYiIGZpbGwtb3BhY2l0eT0iMC4wNSI+PHBhdGggZD0iTTM2IDM0djItaDJ2LTJoLTJ6Ii8+PC9nPjwvZz48L3N2Zz4=')] opacity-20"></div>
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
          <h2 className="text-4xl font-bold mb-6 text-white">Join Our Success Story</h2>
          <p className="text-xl mb-8 text-blue-100">
            Partner with us to transform your business with innovative technology solutions
          </p>
          <a href="/contact" className="inline-block bg-white text-blue-600 px-10 py-4 rounded-lg font-semibold hover:shadow-xl transition-all duration-300 hover:scale-105">
            Let's Talk
          </a>
        </div>
      </section>
    </main>
  )
}
