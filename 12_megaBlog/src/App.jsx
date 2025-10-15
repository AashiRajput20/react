import { useState,useEffect } from 'react'
import { useDispatch } from 'react-redux'
import AuthService from "./appwrite/auth"
import { login,logout } from './store/authSlice'
import { Outlet } from 'react-router-dom'


function App() {
  console.log(import.meta.env.VITE_APPWRITE_URL)
   const[loading, setloading] = useState(true)
    const dispatch = useDispatch()
    useEffect(() => {
      AuthService.getCurrentUser()
      .then((userData) => {
        if(userData){
          dispatch(login({userData}))
        }
        else{
          dispatch(logout())
        }
      })
      .finally(() => setloading(false))
    }, [])

    return !loading ? (
  <div className='min-h-screen flex flex-wrap content-between bg-gray-400'>
    <div className='w-full block'>
      <header />
      <main>
       todo: <Outlet/>
      </main>
      <footer />
    </div>
  </div>
) : null
}

export default App
