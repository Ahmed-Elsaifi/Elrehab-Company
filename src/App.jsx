
import './App.css'
import { createBrowserRouter, createHashRouter, RouterProvider } from 'react-router-dom'
import Layout from './Components/Layout/Layout.jsx'
import Home from './Components/Home/Home.jsx'
import About from './Components/About/About.jsx'
import NotFound from './Components/NotFound/NotFound.jsx'
import Booking from './Components/Booking/Booking.jsx'
import Services from './Components/Services/Services.jsx'

function App() {


  const routes =createBrowserRouter([
  {path:'',element:<Layout/>,children:[
    {index:true,element:<Home/>},
    // {path:'cart',element:<Cart/>},
    {path:'about',element:<About/>},
    {path:'/booking',element:<Booking/>},
    {path:'/services',element:<Services/>},
    // {path:'categories',element:<Categories/>},
    // {path:'brands',element:<Brands/>},
    // {path:'order',element:<Order/>},
    // {path:'details/:id',element:<ProductDetails/>},
    // {path:'specificcategories/:id',element:<SpecificCategories/>},

    {path:"*",element:<NotFound/>}
  ]}

])
  

  return (
    <>
    <RouterProvider router={routes}/>
    </>
  )
}

export default App
