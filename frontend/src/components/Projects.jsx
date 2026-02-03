import React from 'react'
import { Trophy, Calendar, Search, Utensils, BookOpen, Check } from 'lucide-react'

const Projects = () => {
  return (
    <>
      {/* Projects Section */}
      <section id="projects" className="relative py-32 px-4 bg-gray-950">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-6xl font-bold mb-4">
              Featured <span className="gradient-text">Projects</span>
            </h2>
            <p className="text-gray-400 text-lg">Building the decentralized future, one block at a time</p>
          </div>

          <div className="space-y-24">
            {/* SoundStake */}
            <div className="group relative grid md:grid-cols-2 gap-12 items-center">
              <div className="order-2 md:order-1 space-y-6">
                <div className="flex items-center gap-3 mb-2">
                  <span className="px-3 py-1 rounded-full bg-orange-500/10 text-orange-400 text-xs mono border border-orange-500/20">BLOCKCHAIN</span>
                  <span className="px-3 py-1 rounded-full bg-purple-500/10 text-purple-400 text-xs mono border border-purple-500/20">HACKATHON WINNER</span>
                </div>
                <h3 className="text-3xl md:text-4xl font-bold group-hover:text-orange-500 transition-colors">
                  SoundStake
                </h3>
                <p className="text-gray-400 text-lg leading-relaxed">
                  A decentralized music staking platform enabling direct artist-fan interaction through transparent investment mechanisms. Fans stake in music projects and receive automated revenue sharing via smart contracts.
                </p>
                <ul className="space-y-2 text-gray-300">
                  <li className="flex items-center gap-2">
                    <Check className="w-4 h-4 text-orange-500" />
                    <span>Smart contract-based revenue distribution</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <Check className="w-4 h-4 text-orange-500" />
                    <span>Tokenized project tracking system</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <Check className="w-4 h-4 text-orange-500" />
                    <span>Secure wallet integration (MetaMask, WalletConnect)</span>
                  </li>
                </ul>
                <div className="flex flex-wrap gap-2 pt-4">
                  <span className="px-3 py-1 rounded-full bg-gray-800 text-gray-300 text-sm mono">Solidity</span>
                  <span className="px-3 py-1 rounded-full bg-gray-800 text-gray-300 text-sm mono">Next.js</span>
                  <span className="px-3 py-1 rounded-full bg-gray-800 text-gray-300 text-sm mono">PostgreSQL</span>
                  <span className="px-3 py-1 rounded-full bg-gray-800 text-gray-300 text-sm mono">Ethers.js</span>
                </div>
              </div>
              <div className="order-1 md:order-2 relative">
                <div className="absolute inset-0 bg-gradient-to-r from-orange-500/20 to-purple-500/20 rounded-2xl blur-2xl transform group-hover:scale-110 transition-transform duration-500"></div>
                <div className="relative glass rounded-2xl p-8 border border-white/10 transform group-hover:-translate-y-2 transition-transform duration-500">
                  <div className="aspect-video rounded-lg bg-gradient-to-br from-gray-900 to-black flex items-center justify-center mb-6 overflow-hidden relative">
                    <div className="absolute inset-0 flex items-center justify-center">
                      <div className="text-6xl animate-pulse">🎵</div>
                    </div>
                    <div className="absolute bottom-4 left-4 right-4 glass rounded-lg p-3">
                      <div className="flex justify-between items-center text-xs mono text-gray-400">
                        <span>ARTIST_STAKE_POOL</span>
                        <span className="text-green-400">● ACTIVE</span>
                      </div>
                      <div className="mt-2 h-2 bg-gray-700 rounded-full overflow-hidden">
                        <div className="h-full w-3/4 bg-gradient-to-r from-orange-500 to-yellow-500"></div>
                      </div>
                    </div>
                  </div>
                  <div className="flex justify-between items-center">
                    <div>
                      <div className="text-sm text-gray-500 mono">1st Runner Up</div>
                      <div className="text-lg font-bold text-white">Monad Hackathon</div>
                    </div>
                    <div className="w-12 h-12 rounded-full bg-orange-500/20 flex items-center justify-center">
                      <Trophy className="w-6 h-6 text-orange-500" />
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Campusify */}
            <div className="group relative grid md:grid-cols-2 gap-12 items-center">
              <div className="relative">
                <div className="absolute inset-0 bg-gradient-to-r from-blue-500/20 to-green-500/20 rounded-2xl blur-2xl transform group-hover:scale-110 transition-transform duration-500"></div>
                <div className="relative glass rounded-2xl p-8 border border-white/10 transform group-hover:-translate-y-2 transition-transform duration-500">
                  <div className="aspect-video rounded-lg bg-gradient-to-br from-gray-900 to-black flex items-center justify-center mb-6 overflow-hidden">
                    <div className="grid grid-cols-2 gap-4 p-8 w-full">
                      <div className="glass rounded-lg p-4 text-center">
                        <Calendar className="w-8 h-8 text-blue-500 mx-auto mb-2" />
                        <div className="text-xs mono">EVENTS</div>
                      </div>
                      <div className="glass rounded-lg p-4 text-center">
                        <Search className="w-8 h-8 text-green-500 mx-auto mb-2" />
                        <div className="text-xs mono">LOST & FOUND</div>
                      </div>
                      <div className="glass rounded-lg p-4 text-center">
                        <Utensils className="w-8 h-8 text-yellow-500 mx-auto mb-2" />
                        <div className="text-xs mono">MESS MENU</div>
                      </div>
                      <div className="glass rounded-lg p-4 text-center">
                        <BookOpen className="w-8 h-8 text-purple-500 mx-auto mb-2" />
                        <div className="text-xs mono">NOTES</div>
                      </div>
                    </div>
                  </div>
                  <div className="flex justify-between items-center">
                    <div>
                      <div className="text-sm text-gray-500 mono">Full Stack</div>
                      <div className="text-lg font-bold text-white">Campus Utility</div>
                    </div>
                    <div className="flex -space-x-2">
                      <div className="w-8 h-8 rounded-full bg-blue-500 border-2 border-black"></div>
                      <div className="w-8 h-8 rounded-full bg-green-500 border-2 border-black"></div>
                      <div className="w-8 h-8 rounded-full bg-yellow-500 border-2 border-black"></div>
                    </div>
                  </div>
                </div>
              </div>
              <div className="space-y-6">
                <div className="flex items-center gap-3 mb-2">
                  <span className="px-3 py-1 rounded-full bg-blue-500/10 text-blue-400 text-xs mono border border-blue-500/20">FULL STACK</span>
                  <span className="px-3 py-1 rounded-full bg-green-500/10 text-green-400 text-xs mono border border-green-500/20">PRODUCTION</span>
                </div>
                <h3 className="text-3xl md:text-4xl font-bold group-hover:text-blue-500 transition-colors">
                  Campusify
                </h3>
                <p className="text-gray-400 text-lg leading-relaxed">
                  Comprehensive campus utility web application streamlining student life at IIIT Lucknow. Features include event listings, lost and found, real-time mess menu updates, and collaborative study notes sharing.
                </p>
                <ul className="space-y-2 text-gray-300">
                  <li className="flex items-center gap-2">
                    <Check className="w-4 h-4 text-blue-500" />
                    <span>NextAuth.js secure authentication</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <Check className="w-4 h-4 text-blue-500" />
                    <span>Role-based access control</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <Check className="w-4 h-4 text-blue-500" />
                    <span>Real-time updates with MongoDB</span>
                  </li>
                </ul>
                <div className="flex flex-wrap gap-2 pt-4">
                  <span className="px-3 py-1 rounded-full bg-gray-800 text-gray-300 text-sm mono">Next.js</span>
                  <span className="px-3 py-1 rounded-full bg-gray-800 text-gray-300 text-sm mono">Express.js</span>
                  <span className="px-3 py-1 rounded-full bg-gray-800 text-gray-300 text-sm mono">MongoDB</span>
                  <span className="px-3 py-1 rounded-full bg-gray-800 text-gray-300 text-sm mono">Tailwind</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Skills & Technologies */}
      <section className="relative py-32 px-4 bg-black overflow-hidden">
        <div className="absolute inset-0 opacity-20">
          <div className="absolute inset-0" style={{background: 'radial-gradient(circle at 50% 50%, rgba(247, 147, 26, 0.3) 0%, transparent 50%)'}}></div>
        </div>
        
        <div className="max-w-7xl mx-auto relative z-10">
          <h2 className="text-4xl md:text-6xl font-bold text-center mb-16">
            Tech <span className="gradient-text">Stack</span>
          </h2>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {/* Languages */}
            <div className="glass rounded-xl p-6 hover:bg-white/5 transition-all duration-300 group border border-white/5 hover:border-orange-500/30">
              <div className="text-orange-500 mb-4 text-4xl mono group-hover:scale-110 transition-transform">01</div>
              <h3 className="text-xl font-bold mb-4">Languages</h3>
              <div className="space-y-2 text-gray-400 mono text-sm">
                <div className="flex justify-between">
                  <span>TypeScript</span>
                  <span className="text-orange-500">●●●●●</span>
                </div>
                <div className="flex justify-between">
                  <span>Solidity</span>
                  <span className="text-orange-500">●●●●○</span>
                </div>
                <div className="flex justify-between">
                  <span>C++</span>
                  <span className="text-orange-500">●●●●●</span>
                </div>
                <div className="flex justify-between">
                  <span>Python</span>
                  <span className="text-orange-500">●●●●○</span>
                </div>
                <div className="flex justify-between">
                  <span>Java</span>
                  <span className="text-orange-500">●●●○○</span>
                </div>
              </div>
            </div>

            {/* Blockchain */}
            <div className="glass rounded-xl p-6 hover:bg-white/5 transition-all duration-300 group border border-white/5 hover:border-orange-500/30">
              <div className="text-orange-500 mb-4 text-4xl mono group-hover:scale-110 transition-transform">02</div>
              <h3 className="text-xl font-bold mb-4">Blockchain</h3>
              <div className="space-y-2 text-gray-400 mono text-sm">
                <div className="flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-orange-500"></span>
                  <span>Ethereum</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-yellow-500"></span>
                  <span>Lightning Network</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-blue-500"></span>
                  <span>Smart Contracts</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-green-500"></span>
                  <span>Ethers.js</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-purple-500"></span>
                  <span>ERC-20/721</span>
                </div>
              </div>
            </div>

            {/* Web Dev */}
            <div className="glass rounded-xl p-6 hover:bg-white/5 transition-all duration-300 group border border-white/5 hover:border-orange-500/30">
              <div className="text-orange-500 mb-4 text-4xl mono group-hover:scale-110 transition-transform">03</div>
              <h3 className="text-xl font-bold mb-4">Web Dev</h3>
              <div className="space-y-2 text-gray-400 mono text-sm">
                <div className="flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-white"></span>
                  <span>Next.js / React</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-green-500"></span>
                  <span>Node.js</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-blue-500"></span>
                  <span>Express.js</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-cyan-500"></span>
                  <span>Tailwind CSS</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-purple-500"></span>
                  <span>NextAuth.js</span>
                </div>
              </div>
            </div>

            {/* Tools */}
            <div className="glass rounded-xl p-6 hover:bg-white/5 transition-all duration-300 group border border-white/5 hover:border-orange-500/30">
              <div className="text-orange-500 mb-4 text-4xl mono group-hover:scale-110 transition-transform">04</div>
              <h3 className="text-xl font-bold mb-4">Tools</h3>
              <div className="space-y-2 text-gray-400 mono text-sm">
                <div className="flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-orange-500"></span>
                  <span>Git / GitHub</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-blue-500"></span>
                  <span>Docker</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-yellow-500"></span>
                  <span>AWS</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-green-500"></span>
                  <span>PostgreSQL / Mongo</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-gray-500"></span>
                  <span>Linux</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}

export default Projects
