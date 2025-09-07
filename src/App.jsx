import { createBrowserRouter, RouterProvider } from 'react-router-dom';

import './App.css'
import{ Home } from "./pages/Home";
import {About} from "./pages/About"
import { Country } from "./pages/Country";
import {Contact} from "./pages/Contact"
import Applayout from './components/layout/Applayout';
import ErrorPage from './pages/ErrorPage';
import { CountryDetail } from './components/layout/CountryDetail';



const router = createBrowserRouter([
  {
    path: "/",
    element : <Applayout/>,
    errorElement: <ErrorPage/>,
    children: [
  {
    path: "/",
    element: <Home/>,
  },
  {
    path:"/about",
    element: <About/>,
  },
  {
    path: "contact",
    element:<Contact/>,
  },
  {
    path:"country",
    element: <Country/>,
  },
  {
    path: "country/:id",
    element:<CountryDetail />,
  },
  ]}
   
])

function App() {
  

  return (
   <RouterProvider router={router}>

   </RouterProvider>
  )
}

export default App
