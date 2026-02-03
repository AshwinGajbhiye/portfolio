import React from 'react'
import { GitPullRequest, CheckCircle, ExternalLink, FileCode, Wallet } from 'lucide-react'

const Contributions = () => {
  return (
    <section id="contributions" className="relative py-32 px-4 bg-black overflow-hidden">
      {/* Background Elements */}
      <div className="absolute inset-0 bitcoin-pattern opacity-50"></div>
      <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-orange-500 to-transparent"></div>
      
      <div className="max-w-7xl mx-auto relative z-10">
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-green-500/10 border border-green-500/30 text-green-400 mono text-sm mb-4">
            <span className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></span>
            MERGED INTO PRODUCTION
          </div>
          <h2 className="text-4xl md:text-6xl font-bold mb-4">
            BTCPayServer <span className="text-orange-500">Contributions</span>
          </h2>
          <p className="text-gray-400 text-lg max-w-2xl mx-auto">
            Active open source contributor to the world's leading Bitcoin payment processor. 
            My code is now running in production, processing real Bitcoin transactions worldwide.
          </p>
        </div>

        {/* Contribution Cards */}
        <div className="grid md:grid-cols-2 gap-8 mb-16">
          {/* PR 6980 */}
          <div className="group relative glass rounded-2xl p-8 hover:bg-white/5 transition-all duration-500 border border-white/10 hover:border-orange-500/50 overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-br from-orange-500/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity"></div>
            
            <div className="relative z-10">
              <div className="flex justify-between items-start mb-4">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 rounded-full bg-orange-500/20 flex items-center justify-center">
                    <GitPullRequest className="w-6 h-6 text-orange-500" />
                  </div>
                  <div>
                    <div className="text-xs text-gray-500 mono">PR #6980</div>
                    <div className="text-green-400 text-sm flex items-center gap-1">
                      <CheckCircle className="w-3 h-3" />
                      MERGED
                    </div>
                  </div>
                </div>
                <a href="https://github.com/btcpayserver/btcpayserver/pull/6980" target="_blank" rel="noopener noreferrer" className="text-gray-500 hover:text-white transition-colors">
                  <ExternalLink className="w-5 h-5" />
                </a>
              </div>

              <h3 className="text-xl font-bold mb-3 group-hover:text-orange-500 transition-colors">
                Hide Payment Method Selector for Single Payment
              </h3>
              
              <p className="text-gray-400 text-sm mb-6 leading-relaxed">
                Implemented intelligent UI logic to hide the 'Pay with' section when only one payment method is available or when unified QR is enabled. This improves UX for retail/POS scenarios by keeping the QR code above the fold on small screens.
              </p>

              <div className="space-y-3 mb-6">
                <div className="flex items-center gap-2 text-sm text-gray-300">
                  <FileCode className="w-4 h-4 text-orange-500" />
                  <span className="mono">Checkout.cshtml</span>
                </div>
                <div className="flex items-center gap-2 text-sm text-gray-300">
                  <FileCode className="w-4 h-4 text-orange-500" />
                  <span className="mono">checkout.js</span>
                </div>
              </div>

              <div className="flex flex-wrap gap-2">
                <span className="px-3 py-1 rounded-full bg-blue-500/10 text-blue-400 text-xs mono">C#</span>
                <span className="px-3 py-1 rounded-full bg-yellow-500/10 text-yellow-400 text-xs mono">JavaScript</span>
                <span className="px-3 py-1 rounded-full bg-orange-500/10 text-orange-400 text-xs mono">Vue.js</span>
              </div>
            </div>
          </div>

          {/* PR 6982 */}
          <div className="group relative glass rounded-2xl p-8 hover:bg-white/5 transition-all duration-500 border border-white/10 hover:border-orange-500/50 overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-br from-orange-500/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity"></div>
            
            <div className="relative z-10">
              <div className="flex justify-between items-start mb-4">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 rounded-full bg-orange-500/20 flex items-center justify-center">
                    <GitPullRequest className="w-6 h-6 text-orange-500" />
                  </div>
                  <div>
                    <div className="text-xs text-gray-500 mono">PR #6982</div>
                    <div className="text-green-400 text-sm flex items-center gap-1">
                      <CheckCircle className="w-3 h-3" />
                      MERGED
                    </div>
                  </div>
                </div>
                <a href="https://github.com/btcpayserver/btcpayserver/pull/6982" target="_blank" rel="noopener noreferrer" className="text-gray-500 hover:text-white transition-colors">
                  <ExternalLink className="w-5 h-5" />
                </a>
              </div>

              <h3 className="text-xl font-bold mb-3 group-hover:text-orange-500 transition-colors">
                Show Payment Request Title in Wallet Tooltip
              </h3>
              
              <p className="text-gray-400 text-sm mb-6 leading-relaxed">
                Enhanced wallet transaction tooltips to display payment request titles, improving transaction identification and user context. This helps merchants quickly identify which payment request a transaction belongs to.
              </p>

              <div className="space-y-3 mb-6">
                <div className="flex items-center gap-2 text-sm text-gray-300">
                  <Wallet className="w-4 h-4 text-orange-500" />
                  <span>Wallet Transaction View</span>
                </div>
                <div className="flex items-center gap-2 text-sm text-gray-300">
                  <FileCode className="w-4 h-4 text-orange-500" />
                  <span>UI/UX Enhancement</span>
                </div>
              </div>

              <div className="flex flex-wrap gap-2">
                <span className="px-3 py-1 rounded-full bg-blue-500/10 text-blue-400 text-xs mono">C#</span>
                <span className="px-3 py-1 rounded-full bg-purple-500/10 text-purple-400 text-xs mono">Razor</span>
                <span className="px-3 py-1 rounded-full bg-green-500/10 text-green-400 text-xs mono">UX</span>
              </div>
            </div>
          </div>
        </div>

        {/* Stats Row */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <div className="glass p-6 rounded-xl text-center border-t-2 border-orange-500">
            <div className="text-3xl font-bold text-white mb-1 mono">2</div>
            <div className="text-sm text-gray-500">PRs Merged</div>
          </div>
          <div className="glass p-6 rounded-xl text-center border-t-2 border-yellow-500">
            <div className="text-3xl font-bold text-white mb-1 mono">15k+</div>
            <div className="text-sm text-gray-500">Merchants Using</div>
          </div>
          <div className="glass p-6 rounded-xl text-center border-t-2 border-orange-400">
            <div className="text-3xl font-bold text-white mb-1 mono">100%</div>
            <div className="text-sm text-gray-500">Code Reviewed</div>
          </div>
          <div className="glass p-6 rounded-xl text-center border-t-2 border-yellow-400">
            <div className="text-3xl font-bold text-white mb-1 mono">Global</div>
            <div className="text-sm text-gray-500">Impact</div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Contributions
