import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import { createBrowserRouter, RouterProvider } from 'react-router'
import App from './App'
import Root from './components/Root'
import Home from './components/Home'
import Mobiles from './components/Mobiles'
import Laptop from './components/Laptop'
import User from './components/User'

const router = createBrowserRouter([
  {
    path:"/",
    Component: Root,
    children:[
      {index:true, Component: Home},
      {path:"mobile", Component: Mobiles},
      {path:"laptop", Component: Laptop}
    ]
  },
  {
    path: "app",
    Component: App
  },
  {
    path:"user",
    loader: () => fetch('https://dummyjson.com/users'),
    Component: User
  }
])

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <RouterProvider router={router}/>
  </StrictMode>,
)