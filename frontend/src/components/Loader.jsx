import React from 'react'

const Loader = () => {
  return (
    <div className="fixed inset-0 bg-dark-bg z-50 flex justify-center items-center flex-col">
      <div className="text-6xl mb-4">₿</div>
      <div className="loader-text mono">INITIALIZING BITCOIN PROTOCOL...</div>
      <div className="mt-4 w-64 h-1 bg-gray-800 rounded overflow-hidden">
        <div className="h-full bg-orange-500 w-full transition-all duration-1000 animate-pulse"></div>
      </div>
    </div>
  )
}

export default Loader
