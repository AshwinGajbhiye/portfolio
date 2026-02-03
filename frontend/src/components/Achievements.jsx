import React from 'react'
import { Code2, Trophy } from 'lucide-react'

const Achievements = () => {
  return (
    <section id="achievements" className="relative py-32 px-4 bg-gray-950 overflow-hidden">
      <div className="max-w-7xl mx-auto">
        <h2 className="text-4xl md:text-6xl font-bold text-center mb-16">
          <span className="gradient-text">Achievements</span> & Recognition
        </h2>

        <div className="grid md:grid-cols-3 gap-8">
          <div className="card-3d group relative h-80">
            <div className="absolute inset-0 glass rounded-2xl border border-white/10 transform transition-transform duration-500 group-hover:rotate-y-12 group-hover:scale-105" style={{transformStyle: 'preserve-3d'}}>
              <div className="card-3d-content h-full flex flex-col items-center justify-center p-8 text-center">
                <div className="w-20 h-20 rounded-full bg-blue-500/20 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                  <Code2 className="w-10 h-10 text-blue-500" />
                </div>
                <h3 className="text-2xl font-bold mb-2">Codeforces</h3>
                <div className="text-4xl font-bold text-blue-500 mono mb-2">1421</div>
                <div className="text-gray-400 mb-4">Specialist</div>
                <div className="text-sm text-gray-500">Peak Rating • Top 25% Globally</div>
              </div>
            </div>
          </div>

          <div className="card-3d group relative h-80">
            <div className="absolute inset-0 glass rounded-2xl border border-white/10 transform transition-transform duration-500 group-hover:-rotate-y-12 group-hover:scale-105" style={{transformStyle: 'preserve-3d'}}>
              <div className="card-3d-content h-full flex flex-col items-center justify-center p-8 text-center">
                <div className="w-20 h-20 rounded-full bg-yellow-500/20 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                  <span className="text-4xl">👨‍🍳</span>
                </div>
                <h3 className="text-2xl font-bold mb-2">CodeChef</h3>
                <div className="text-4xl font-bold text-yellow-500 mono mb-2">1660</div>
                <div className="text-gray-400 mb-4">3★ Coder</div>
                <div className="text-sm text-gray-500">Consistent Performer</div>
              </div>
            </div>
          </div>

          <div className="card-3d group relative h-80">
            <div className="absolute inset-0 glass rounded-2xl border border-white/10 transform transition-transform duration-500 group-hover:rotate-y-12 group-hover:scale-105" style={{transformStyle: 'preserve-3d'}}>
              <div className="card-3d-content h-full flex flex-col items-center justify-center p-8 text-center">
                <div className="w-20 h-20 rounded-full bg-orange-500/20 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                  <Trophy className="w-10 h-10 text-orange-500" />
                </div>
                <h3 className="text-2xl font-bold mb-2">Hackathons</h3>
                <div className="space-y-2 text-sm">
                  <div className="text-orange-400">Monad Hackathon • 1st Runner Up</div>
                  <div className="text-purple-400">Hack-O-Fiesta v5 • Best AI/ML Idea</div>
                  <div className="text-blue-400">TVS Credit 7.0 • Round 2 Qualified</div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-16 glass rounded-2xl p-8 border border-white/10">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            <div>
              <div className="text-4xl font-bold gradient-text mono">600+</div>
              <div className="text-gray-500 mt-2">Problems Solved</div>
            </div>
            <div>
              <div className="text-4xl font-bold gradient-text mono">10+</div>
              <div className="text-gray-500 mt-2">Workshops Conducted</div>
            </div>
            <div>
              <div className="text-4xl font-bold gradient-text mono">GDG</div>
              <div className="text-gray-500 mt-2">Web & Outreach Wing</div>
            </div>
            <div>
              <div className="text-4xl font-bold gradient-text mono">ABGM</div>
              <div className="text-gray-500 mt-2">Grade 3 Flautist</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Achievements
