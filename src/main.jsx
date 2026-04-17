import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import Auth from './pages/Auth.jsx'
import Signin from './pages/Signin.jsx'
import Signup from './pages/Signup.jsx'
import Home from './pages/Home.jsx'
import AllProducts from './pages/AllProducts.jsx'
import AddProduct from './pages/AddProduct.jsx'
import EditProduct from './pages/EditProduct.jsx'

const routes = createBrowserRouter([
  {
    path : '/' ,
    element : <Auth /> ,
    children : [
      {
        path : '' ,
        element : <Signin />
      },
      {
        path : 'signup' ,
        element : <Signup />
      }
    ]
  },
  {
    path : "/products", 
    element : <Home /> ,
    children : [
      {
        path : '' ,
        element : <AllProducts />
      },
      {
        path : 'add' ,
        element : <AddProduct />
      },
      {
        path : 'edit/:id' ,
        element : <EditProduct />
      }
    ]
  }
],
{basename : "/Dashboard"})

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <RouterProvider router={routes}/>
  </StrictMode>,
)
