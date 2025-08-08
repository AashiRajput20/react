import { useState } from "react"


function App() {
  const [color,setcolor] = useState("skyblue")

  return (
    <>
    <div className="w-full h-screen flex flex-row justify-center items-center gap-2" style={{backgroundColor: color}}>
      <button className="bg-blue-500 px-3 py-1 text-white rounded" onClick={()=>setcolor("pink")}>pink</button>
      <button className="bg-blue-500 px-3 py-1 text-white rounded" onClick={()=>setcolor("green")}>green</button>
      <button className="bg-blue-500 px-3 py-1 text-white rounded" onClick={()=>setcolor("orange")}>orange</button>
      <button className="bg-blue-500 px-3 py-1 text-white rounded" onClick={()=>setcolor("red")}>red</button>
      <button className="bg-blue-500 px-3 py-1 text-white rounded" onClick={()=>setcolor("yellow")}>yellow</button>
      <button className="bg-blue-500 px-3 py-1 text-white rounded" onClick={()=>setcolor("olive")}>olive</button>
    </div>
    </>
  )
}

export default App
