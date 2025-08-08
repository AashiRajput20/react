import { useState } from 'react'
import Login from './components/login';
import Profile from './components/profile';
import UserContextProvider from './context/userContextProvider';


function App() {

  return (
    <UserContextProvider>
    <h1 className="text-2xl text-red-500">hello i am aashi</h1>
    <Login/>
    <Profile/>
    </UserContextProvider>
  )
}

export default App
