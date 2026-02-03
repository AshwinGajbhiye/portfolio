import React, { useEffect, useRef, useState } from 'react'
import { ArrowRight, Github, CheckCircle, Zap, Trophy, ChevronDown } from 'lucide-react'

const Hero = () => {
  const canvasRef = useRef(null)
  const [displayText, setDisplayText] = useState('')
  const fullText = 'Building the future of Bitcoin payments through code_'

  useEffect(() => {
    // Typewriter effect
    let i = 0
    const typeWriter = () => {
      if (i < fullText.length) {
        setDisplayText(fullText.slice(0, i + 1))
        i++
        setTimeout(typeWriter, 50)
      }
    }
    setTimeout(typeWriter, 1500)
  }, [])

  useEffect(() => {
    // Three.js-like canvas animation
    const canvas = canvasRef.current
    if (!canvas) return

    const ctx = canvas.getContext('2d')
    canvas.width = window.innerWidth
    canvas.height = window.innerHeight

    const particles = []
    const particleCount = 200

    for (let i = 0; i < particleCount; i++) {
      particles.push({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        vx: (Math.random() - 0.5) * 0.5,
        vy: (Math.random() - 0.5) * 0.5,
        radius: Math.random() * 2 + 1,
        color: `rgba(${247 + Math.random() * 8}, ${147 + Math.random() * 50}, ${26 + Math.random() * 25}, 0.8)`
      })
    }

    let mouseX = 0
    let mouseY = 0

    const handleMouseMove = (e) => {
      mouseX = (e.clientX / window.innerWidth) * 2 - 1
      mouseY = -(e.clientY / window.innerHeight) * 2 + 1
    }

    window.addEventListener('mousemove', handleMouseMove)

    const animate = () => {
      ctx.fillStyle = 'rgba(10, 10, 10, 0.1)'
      ctx.fillRect(0, 0, canvas.width, canvas.height)

      particles.forEach((particle) => {
        particle.x += particle.vx + mouseX * 0.5
        particle.y += particle.vy + mouseY * 0.5

        if (particle.x < 0 || particle.x > canvas.width) particle.vx *= -1
        if (particle.y < 0 || particle.y > canvas.height) particle.vy *= -1

        ctx.beginPath()
        ctx.arc(particle.x, particle.y, particle.radius, 0, Math.PI * 2)
        ctx.fillStyle = particle.color
        ctx.fill()
      })

      requestAnimationFrame(animate)
    }

    animate()

    const handleResize = () => {
      canvas.width = window.innerWidth
      canvas.height = window.innerHeight
    }

    window.addEventListener('resize', handleResize)
    return () => {
      window.removeEventListener('resize', handleResize)
      window.removeEventListener('mousemove', handleMouseMove)
    }
  }, [])

  return (
    <section className="relative h-screen w-full overflow-hidden flex items-center justify-center">
      <canvas ref={canvasRef} className="absolute inset-0 z-0" />
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-black/50 to-black z-10"></div>

      <div className="relative z-20 text-center px-4 max-w-6xl mx-auto">
        <div className="mb-6 inline-block">
          <span className="px-4 py-2 rounded-full border border-orange-500/30 bg-orange-500/10 text-orange-400 mono text-sm tracking-wider animate-pulse">
            OPEN SOURCE CONTRIBUTOR • BLOCKCHAIN DEV • IIIT LUCKNOW
          </span>
        </div>

        <h1 className="text-5xl md:text-8xl font-bold mb-6 leading-tight">
          <span className="glitch block" data-text="ASHWIN_GAJBHIYE">ASHWIN_GAJBHIYE</span>
        </h1>

        <p className="text-xl md:text-2xl text-gray-400 mb-8 max-w-2xl mx-auto mono">
          {displayText}
        </p>

        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
          <a
            href="#contributions"
            className="group relative px-8 py-4 bg-orange-500 text-black font-bold rounded-lg overflow-hidden transition-all hover:scale-105 pulse-orange"
          >
            <span className="relative z-10 flex items-center gap-2 mono">
              VIEW BTC CONTRIBUTIONS
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </span>
            <div className="absolute inset-0 bg-white/20 translate-y-full group-hover:translate-y-0 transition-transform duration-300"></div>
          </a>

          <a
            href="https://github.com/AshwinGajbhiye"
            target="_blank"
            rel="noopener noreferrer"
            className="px-8 py-4 border border-white/20 rounded-lg hover:border-orange-500 hover:bg-orange-500/10 transition-all mono flex items-center gap-2"
          >
            <Github className="w-5 h-5" />
            GitHub
          </a>
        </div>

        <div className="mt-12 flex justify-center gap-8 text-gray-500 mono text-sm flex-wrap">
          <div className="flex items-center gap-2">
            <CheckCircle className="w-4 h-4 text-green-500" />
            <span>2x BTCPayServer Merged</span>
          </div>
          <div className="flex items-center gap-2">
            <Zap className="w-4 h-4 text-yellow-500" />
            <span>600+ DSA Problems</span>
          </div>
          <div className="flex items-center gap-2">
            <Trophy className="w-4 h-4 text-orange-500" />
            <span>CF 1421 Rating</span>
          </div>
        </div>
      </div>

      <div className="absolute bottom-10 left-1/2 transform -translate-x-1/2 z-20 animate-bounce">
        <ChevronDown className="w-8 h-8 text-orange-500" />
      </div>
    </section>
  )
}

export default Hero
