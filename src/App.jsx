import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'

function App() {
  const [count, setCount] = useState(0)

  return (
    // 1. We changed <> to this styled div:
    <div className="min-h-screen bg-slate-900 text-white flex flex-col items-center justify-center gap-8">
      
      {/* Logos */}
      <div className="flex gap-8">
        <a href="https://vite.dev" target="_blank">
          <img src={viteLogo} className="logo w-24 h-24" alt="Vite logo" />
        </a>
        <a href="https://react.dev" target="_blank">
          <img src={reactLogo} className="logo react w-24 h-24 animate-spin-slow" alt="React logo" />
        </a>
      </div>

      {/* Title */}
      <h1 className="text-5xl font-bold text-blue-400 tracking-tight">
        My Workout App
      </h1>

      {/* Card Section */}
      <div className="card bg-slate-800 p-6 rounded-xl shadow-lg border border-slate-700 text-center">
        <button 
          onClick={() => setCount((count) => count + 1)}
          className="bg-blue-600 hover:bg-blue-500 text-white font-bold py-2 px-4 rounded transition-colors"
        >
          count is {count}
        </button>
        <p className="mt-4 text-slate-400">
          Edit <code>src/App.jsx</code> and save to test HMR
        </p>
      </div>

      <p className="text-slate-500">
        Click on the Vite and React logos to learn more
      </p>
    
    </div> // 2. And we closed it with a real div instead of </>
  )
}

export default App