import React from 'react'
import { Mail, Phone, Github, Linkedin, Code, Terminal } from 'lucide-react'

const Contact = () => {
  return (
    <section id="contact" className="relative py-32 px-4 bg-black overflow-hidden">
      <div className="absolute inset-0">
        <div className="absolute inset-0 bg-gradient-to-t from-orange-900/20 to-transparent"></div>
      </div>
      
      <div className="max-w-4xl mx-auto relative z-10 text-center">
        <h2 className="text-4xl md:text-6xl font-bold mb-6">
          Ready to <span className="gradient-text">Build</span> the Future?
        </h2>
        <p className="text-xl text-gray-400 mb-12 max-w-2xl mx-auto">
          Passionate about Bitcoin and open source? Let's connect and build something that changes how the world thinks about money.
        </p>

        <div className="flex flex-col sm:flex-row gap-6 justify-center mb-12">
          <a href="mailto:ashwingajbhiye36@gmail.com" className="group px-8 py-4 bg-orange-500 text-black font-bold rounded-lg hover:scale-105 transition-all flex items-center justify-center gap-3 pulse-orange">
            <Mail className="w-5 h-5" />
            <span className="mono">ashwingajbhiye36@gmail.com</span>
          </a>
          <a href="tel:+917757948048" className="px-8 py-4 border border-white/20 rounded-lg hover:border-orange-500 hover:bg-orange-500/10 transition-all flex items-center justify-center gap-3 mono">
            <Phone className="w-5 h-5" />
            +91 77579 48048
          </a>
        </div>

        <div className="flex justify-center gap-6">
          <a href="https://github.com/AshwinGajbhiye" target="_blank" rel="noopener noreferrer" className="w-12 h-12 rounded-full glass flex items-center justify-center hover:bg-orange-500 hover:text-black transition-all hover:scale-110">
            <Github className="w-5 h-5" />
          </a>
          <a href="https://linkedin.com/in/ashwin-gajbhiye" target="_blank" rel="noopener noreferrer" className="w-12 h-12 rounded-full glass flex items-center justify-center hover:bg-blue-500 hover:text-white transition-all hover:scale-110">
            <Linkedin className="w-5 h-5" />
          </a>
          <a href="https://codeforces.com/profile/yourhandle" target="_blank" rel="noopener noreferrer" className="w-12 h-12 rounded-full glass flex items-center justify-center hover:bg-blue-400 hover:text-white transition-all hover:scale-110">
            <Code className="w-5 h-5" />
          </a>
          <a href="https://leetcode.com/yourhandle" target="_blank" rel="noopener noreferrer" className="w-12 h-12 rounded-full glass flex items-center justify-center hover:bg-yellow-500 hover:text-black transition-all hover:scale-110">
            <Terminal className="w-5 h-5" />
          </a>
        </div>

        <div className="mt-16 pt-8 border-t border-white/10">
          <p className="text-gray-600 mono text-sm">
            Built with <span className="text-orange-500">passion</span> and <span className="text-orange-500">code</span>
          </p>
        </div>
      </div>
    </section>
  )
}

export default Contact
