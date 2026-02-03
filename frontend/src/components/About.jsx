import React from 'react'

const About = () => {
  return (
    <section id="about" className="relative py-32 px-4 overflow-hidden blockchain-bg">
      <div className="max-w-7xl mx-auto">
        <div className="grid md:grid-cols-2 gap-16 items-center">
          {/* 3D Floating Elements */}
          <div className="relative h-96 flex items-center justify-center">
            <div className="absolute w-64 h-64 border-2 border-orange-500/30 rounded-lg transform rotate-12 float" style={{animationDelay: '0s'}}></div>
            <div className="absolute w-64 h-64 border-2 border-yellow-500/30 rounded-lg transform -rotate-12 float" style={{animationDelay: '2s'}}></div>
            <div className="absolute w-48 h-48 bg-gradient-to-br from-orange-500/20 to-yellow-500/20 rounded-full blur-2xl"></div>
            <div className="relative z-10 text-center">
              <div className="text-6xl font-bold mono gradient-text mb-2">IIIT</div>
              <div className="text-2xl text-gray-400 mono">LUCKNOW</div>
              <div className="mt-4 text-orange-500 mono">2023-2027</div>
            </div>
          </div>

          <div className="space-y-6">
            <h2 className="text-4xl md:text-5xl font-bold mb-6">
              Crafting <span className="gradient-text">Decentralized</span> Solutions
            </h2>
            <p className="text-gray-400 text-lg leading-relaxed">
              Computer Science undergrad at IIIT Lucknow with a passion for Bitcoin and blockchain technology. 
              I specialize in building full-stack applications that bridge the gap between complex blockchain protocols and intuitive user experiences.
            </p>
            <p className="text-gray-400 text-lg leading-relaxed">
              Currently contributing to <span className="text-orange-500 font-bold">BTCPayServer</span>, the world's most popular open-source Bitcoin payment processor. 
              My work focuses on improving UX for retail and POS systems, making Bitcoin payments more accessible worldwide.
            </p>
            
            <div className="grid grid-cols-2 gap-4 mt-8">
              <div className="glass p-4 rounded-lg border-l-4 border-orange-500">
                <div className="text-2xl font-bold text-white mono">C++</div>
                <div className="text-sm text-gray-500">Competitive Programming</div>
              </div>
              <div className="glass p-4 rounded-lg border-l-4 border-yellow-500">
                <div className="text-2xl font-bold text-white mono">Solidity</div>
                <div className="text-sm text-gray-500">Smart Contracts</div>
              </div>
              <div className="glass p-4 rounded-lg border-l-4 border-orange-400">
                <div className="text-2xl font-bold text-white mono">TypeScript</div>
                <div className="text-sm text-gray-500">Full Stack</div>
              </div>
              <div className="glass p-4 rounded-lg border-l-4 border-yellow-400">
                <div className="text-2xl font-bold text-white mono">Next.js</div>
                <div className="text-sm text-gray-500">Web Apps</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default About
