'use client'
import { useState } from 'react'
import { MessageCircle, X, Send } from 'lucide-react'

export default function Chatbot() {
  const [isOpen, setIsOpen] = useState(false)
  const [messages, setMessages] = useState([
    { text: 'Hi! How can I help you today?', sender: 'bot' }
  ])
  const [input, setInput] = useState('')

  const handleSend = () => {
    if (!input.trim()) return
    
    setMessages([...messages, { text: input, sender: 'user' }])
    
    setTimeout(() => {
      const responses = [
        'Thank you for your message! Our team will assist you shortly.',
        'I can help you with information about our technology services. What would you like to know?',
        'For detailed inquiries, please contact us at hello@nebulafinserv.com',
        'We offer comprehensive software development services. Check our Services page for more details!',
        'Our team of experts is ready to help transform your business with innovative solutions.'
      ]
      setMessages(prev => [...prev, { 
        text: responses[Math.floor(Math.random() * responses.length)], 
        sender: 'bot' 
      }])
    }, 1000)
    
    setInput('')
  }

  return (
    <>
      {!isOpen && (
        <button onClick={() => setIsOpen(true)}
          className="fixed bottom-8 left-8 bg-gradient-to-r from-blue-600 to-cyan-600 text-white p-4 rounded-full shadow-lg hover:shadow-xl hover:shadow-blue-500/50 transition-all duration-300 hover:scale-110 z-50">
          <MessageCircle size={24} />
        </button>
      )}

      {isOpen && (
        <div className="fixed bottom-8 left-8 w-80 h-96 bg-gray-900 border border-gray-700 rounded-xl shadow-2xl z-50 flex flex-col">
          <div className="bg-gradient-to-r from-blue-600 to-cyan-600 text-white p-4 rounded-t-xl flex justify-between items-center">
            <h3 className="font-semibold">AI Assistant</h3>
            <button onClick={() => setIsOpen(false)} className="hover:scale-110 transition-transform">
              <X size={20} />
            </button>
          </div>
          
          <div className="flex-1 overflow-y-auto p-4 space-y-3 bg-gray-900">
            {messages.map((msg, i) => (
              <div key={i} className={`flex ${msg.sender === 'user' ? 'justify-end' : 'justify-start'}`}>
                <div className={`max-w-[70%] p-3 rounded-lg ${
                  msg.sender === 'user' 
                    ? 'bg-gradient-to-r from-blue-600 to-cyan-600 text-white' 
                    : 'bg-gray-800 text-gray-200 border border-gray-700'
                }`}>
                  {msg.text}
                </div>
              </div>
            ))}
          </div>

          <div className="p-4 border-t border-gray-700 flex gap-2 bg-gray-900 rounded-b-xl">
            <input type="text" value={input} onChange={(e) => setInput(e.target.value)}
              onKeyPress={(e) => e.key === 'Enter' && handleSend()}
              placeholder="Type a message..."
              className="flex-1 bg-gray-800 border border-gray-700 rounded-lg px-3 py-2 text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-blue-500" />
            <button onClick={handleSend}
              className="bg-gradient-to-r from-blue-600 to-cyan-600 text-white p-2 rounded-lg hover:shadow-lg hover:shadow-blue-500/50 transition-all">
              <Send size={20} />
            </button>
          </div>
        </div>
      )}
    </>
  )
}
