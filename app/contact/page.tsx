'use client'
import { useEffect, useRef, useState } from 'react'
import { gsap } from 'gsap'
import { Send } from 'lucide-react'

export default function Contact() {
  const headerRef = useRef(null)
  const [formData, setFormData] = useState({ name: '', email: '', phone: '', message: '' })
  const [submitted, setSubmitted] = useState(false)

  useEffect(() => {
    gsap.fromTo(headerRef.current,
      { opacity: 0, y: 50 },
      { opacity: 1, y: 0, duration: 1 }
    )
  }, [])

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    setSubmitted(true)
    setTimeout(() => {
      setSubmitted(false)
      setFormData({ name: '', email: '', phone: '', message: '' })
    }, 3000)
  }

  return (
    <main className="pt-20 bg-gray-900 min-h-screen flex items-center justify-center">
      <div className="w-full max-w-2xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        
        {/* Header */}
        <div ref={headerRef} className="text-center mb-12">
         
          <h1 className="text-5xl md:text-6xl font-bold mb-6 text-white">
            Contact <span className="bg-gradient-to-r from-blue-400 to-cyan-400 bg-clip-text text-transparent">Us</span>
          </h1>
          <p className="text-xl text-gray-400">
            Have a project in mind? We&apos;d love to hear from you.
          </p>
        </div>

        {/* Contact Form */}
        <div className="bg-gradient-to-br from-gray-800 to-gray-900 border border-gray-700 p-8 md:p-10 rounded-2xl shadow-2xl">
          
          {submitted ? (
            <div className="bg-green-500/10 border border-green-500/20 text-green-400 p-8 rounded-lg text-center">
              <div className="text-5xl mb-4">✓</div>
              <p className="font-semibold text-xl">Thank you for your message!</p>
              <p className="text-sm mt-2 text-green-400/80">We will get back to you within 24 hours.</p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <label className="block text-sm font-medium mb-2 text-gray-300">Full Name *</label>
                <input type="text" required
                  value={formData.name}
                  onChange={(e) => setFormData({...formData, name: e.target.value})}
                  className="w-full px-6 py-4 rounded-lg bg-gray-900 border border-gray-700 text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all text-lg"
                  placeholder="John Doe" />
              </div>
              
              <div>
                <label className="block text-sm font-medium mb-2 text-gray-300">Email Address *</label>
                <input type="email" required
                  value={formData.email}
                  onChange={(e) => setFormData({...formData, email: e.target.value})}
                  className="w-full px-6 py-4 rounded-lg bg-gray-900 border border-gray-700 text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all text-lg"
                  placeholder="john@example.com" />
              </div>
              
              <div>
                <label className="block text-sm font-medium mb-2 text-gray-300">Phone Number</label>
                <input type="tel"
                  value={formData.phone}
                  onChange={(e) => setFormData({...formData, phone: e.target.value})}
                  className="w-full px-6 py-4 rounded-lg bg-gray-900 border border-gray-700 text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all text-lg"
                  placeholder="+1 (234) 567-8900" />
              </div>
              
              <div>
                <label className="block text-sm font-medium mb-2 text-gray-300">Your Message *</label>
                <textarea required rows={6}
                  value={formData.message}
                  onChange={(e) => setFormData({...formData, message: e.target.value})}
                  className="w-full px-6 py-4 rounded-lg bg-gray-900 border border-gray-700 text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all resize-none text-lg"
                  placeholder="Tell us about your project..."></textarea>
              </div>
              
              <button type="submit"
                className="w-full bg-gradient-to-r from-blue-600 to-cyan-600 text-white py-5 rounded-lg font-semibold text-lg hover:shadow-xl hover:shadow-blue-500/50 transition-all duration-300 hover:scale-[1.02] flex items-center justify-center gap-2">
                <Send size={22} />
                Send Message
              </button>
            </form>
          )}
        </div>

        {/* Contact Info */}
        <div className="mt-8 text-center text-gray-400 text-sm">
          <p>Email: hello@nebulafinserv.com | Phone: +1 (234) 567-8900</p>
          <p className="mt-2">123 Tech Hub, Silicon Valley, CA 94025</p>
        </div>
      </div>
    </main>
  )
}
