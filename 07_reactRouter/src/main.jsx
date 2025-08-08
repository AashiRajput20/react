import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import {Route,
  createBrowserRouter,
  RouterProvider,
  createRoutesFromElements,} from 'react-router-dom'
import './index.css'
import App from './App.jsx'
import Layout from './layout.jsx'
import Home from './components/home/home.jsx'
import Contact from './components/contact/contact.jsx'


const router = createBrowserRouter(
  createRoutesFromElements(
    <Route path = '/' element = {< Layout />}>
      <Route path = '' element = {< Home />}/>
      <Route path="Contact" element= {< Contact/>}/>
    </Route>
  )
)

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <RouterProvider router = {router}/>
  </StrictMode>,
)
