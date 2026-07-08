import React, { useState } from 'react'

function App() {
  const [title, settitle] = useState('')
  const [body, setbody] = useState('')
  const [loading, setloadng] = useState(false)
  const [error, seterror] = useState(null)
  const [res, setres] = useState(null)

  const fetchdata = async () => {
    if(title.trim() === '' || body.trim()=== ''){
      alert('Fill Input Fields')
      return
    }
    setloadng(true)
    seterror(null)

    try {
      const responce = await fetch('https://jsonplaceholder.typicode.com/posts', {
        method: 'POST',
        headers: {
          'Content-type': 'application/json'
        },
        body: JSON.stringify({
          body: body,
          title: title,
          userId: 1
        })
      }
      )
      if (!responce.ok) {
        throw new Error('Error')
      }
      const result = await responce.json()
      setres(result)
      settitle('')
      setbody('')
    } catch (error) {
      seterror(error.message)
    } finally {
      setloadng(false)
    }
  }

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col items-center justify-center p-4 antialiased">
      <div className="w-full max-w-md bg-white rounded-2xl shadow-xl p-6 border border-slate-100 space-y-5">
        
        <div className="space-y-1">
          <h1 className="text-xl font-bold text-slate-800">Create New Post</h1>
          <p className="text-sm text-slate-500">Submit your data to JSONPlaceholder</p>
        </div>

        <div className="space-y-4">
          <input 
            type='text' 
            value={title} 
            onChange={(e)=>settitle(e.target.value)} 
            placeholder='Enter Title'
            className="w-full px-4 py-2.5 rounded-lg border border-slate-200 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition text-slate-700 placeholder-slate-400 text-sm"
          />

          <textarea 
            value={body} 
            placeholder='Enter Body' 
            onChange={(e)=>setbody(e.target.value)} 
            rows="4"
            className="w-full px-4 py-2.5 rounded-lg border border-slate-200 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition text-slate-700 placeholder-slate-400 text-sm resize-none"
          />

          <button 
            onClick={()=>fetchdata()}
            disabled={loading}
            className="w-full bg-blue-600 hover:bg-blue-700 disabled:bg-blue-400 text-white font-medium py-2.5 px-4 rounded-lg transition dynamic shadow-sm active:scale-[0.98] cursor-pointer disabled:cursor-not-allowed"
          >
            {loading ? 'Posting...' : 'Post 👋'}
          </button>
        </div>

        {loading && (
          <div className="flex items-center justify-center space-x-2 text-blue-600 text-sm py-2">
            <span className="animate-spin">⏳</span>
            <span>Loading...</span>
          </div>
        )}

        {error && (
          <div className="p-3 bg-red-50 border border-red-100 rounded-lg text-red-600 text-sm font-medium">
            Error: {error}
          </div>
        )}

        {res && (
          <div className="mt-4 p-4 bg-emerald-50 border border-emerald-100 rounded-xl space-y-2.5 animate-fadeIn">
            <h2 className="text-sm font-bold text-emerald-800 flex items-center gap-1.5">
              <span>✅</span> Post Ho Gaya!
            </h2>
            <div className="text-xs space-y-1 text-slate-600">
              <p><span className="font-semibold text-slate-700">Id:</span> {res.id}</p>  
              <p><span className="font-semibold text-slate-700">Title:</span> {res.title}</p>  
              <p><span className="font-semibold text-slate-700">Body:</span> {res.body}</p>  
            </div>
          </div>
        )}

      </div>
    </div>
  )
}

export default App
