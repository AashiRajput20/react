import { useCallback, useEffect, useRef, useState } from "react"

function App() {
  const [length, setLength] = useState(8)
  const [number, setNumber] = useState(false)
  const [character, setCharacter] = useState(false)
  const [password, setPassword] = useState()
  
  const useReference = useRef(null)


  const makePassword = useCallback(()=>{
    let pass = ""
    let str = "QWERTYUIOPLKJHGFDSAZXCVBNMqwertyuioplkjhgfdsazxcvbnm"
    let Number = "123456789"
    let Character = "!@#$%^&*"
    if(number) str += Number;
    if(character) str += Character;
    for(let i=0;i<length;i++){
      const index = Math.floor((Math.random())*str.length)
      pass+=str[index];
    }
    setPassword(pass)
  },[length,number,character])

  useEffect(()=>{
    makePassword();
  },[number,length,character])


  const copyToClipBoard = useCallback(()=>{
    useReference.current?.select()
    //useReference.current?.setSelectionRange(2,10)
    window.navigator.clipboard.writeText(password);
  },[password])


  return (
    <>
      <div className="w-full h-screen flex justify-center rounded text-white" style={{backgroundColor: "black"}}>
        <div className="w-2/3 h-40 rounded-3xl my-2" style={{backgroundColor: "gray"}}>
        <h3 className="flex justify-center">PASSWORD GENERATOR</h3>
        <div className="flex justify-center my-3">
          <input className="w-96 p-1 border border-gray-400 rounded text-gray-700"
           type="text"
           value = {password}
           readOnly
           ref={useReference}/>
        <button onClick={copyToClipBoard}
        className="bg-blue-500 text-white px-4 py-2 rounded">copy</button>
        </div>
        <div className="flex justify-center">
          <input
            type="range"
            min="8"
            max="20"
            value={length}
            onChange={(e) => setLength(e.target.value)}/> length: {length}
          <input className="ml-3"
            type="checkbox"
            checked={number}
            onChange={(e) => setNumber(e.target.checked)}
          />
          <label>Number</label>
          <input className="ml-3"
            type="checkbox"
            checked={character}
            onChange={(e) => setCharacter(e.target.checked)}
          />
          <label>Character</label>
        </div>
        </div>
      </div>
    </>
  )
}

export default App
