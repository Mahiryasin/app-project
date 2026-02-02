
import { createBrowserRouter, RouterProvider } from 'react-router'
import './App.css'

import { router } from './Routers/Routers'



function App() {

  return (
    <div className='app'>
     <RouterProvider router={router}/>
    </div>
  )
}

export default App
