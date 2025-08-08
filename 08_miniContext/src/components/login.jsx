import React, { useContext, useState } from 'react'
import userContext from '../context/usercontext'

function Login() {
    const {setUser} = useContext(userContext)

    const [userName, setUserName] = useState('')
    const [password, setPassword] = useState('')

    

    const handleSubmit = (e) => {
        e.preventDefault()
        setUser({userName,password});
    }
  return (
    <div>
        <h2>Login</h2>
        <input className="outline outline-2 outline-black focus:outline-red-500 rounded "
        type='text'
        value ={userName}
        onChange={(e)=>setUserName(e.target.value)}
        />
        <h2>Password</h2>
        <input 
        className="outline outline-2 outline-black focus:outline-red-500 rounded"
        type='text'
        value ={password}
        onChange={(e)=>setPassword(e.target.value)}
        />
        <button onClick={handleSubmit}
        className='ml-3 bg-pink-300 px-2 py-1 rounded-xl'>Submit</button>
    </div>
  )
}

export default Login