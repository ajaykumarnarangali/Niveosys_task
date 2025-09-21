import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import Home from './pages/Home'
import ProductEntry from './pages/ProductEntry'
import SalesEntry from './pages/SalesEntry'
import { ToastContainer } from 'react-toastify';

function App() {

  const router = createBrowserRouter([
    { path: '/', element: <Home /> },
    { path: '/add-product', element: <ProductEntry /> },
    { path: '/add-sales', element: <SalesEntry /> },
  ])

  return (
    <>
      <ToastContainer />
      <RouterProvider router={router} />
    </>
  )
}

export default App
