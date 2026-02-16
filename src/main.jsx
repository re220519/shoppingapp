import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css';
import Layout from './components/Layout'
import { createBrowserRouter, RouterProvider } from 'react-router-dom';
import Dashboard from './pages/Dashboard';
import Home from './pages/Home';
import Product from './pages/Product';
import ProductDetail from './pages/ProductDetail';
import Login from './pages/Login'
import CartProvider from './context/CartProvider';
import Cart from './pages/Cart';
import CheckOut from './pages/CheckOut';
import ProtectedRoute from './components/ProtectedRoute';
import AuthProvider from './context/AuthContext';
import {store} from './redux/store';
import { Provider } from 'react-redux';
const router=createBrowserRouter([
  {path:"/",element:<Layout />,
    children:[
      {path:"/",element:<Home/>},
      {path:"products",element:<Product/>},
      {path:"products/:id",element:<ProductDetail />},
      {path:"login",element:<Login />},
      {path:"dashboard",element:
          <Dashboard /> 
      },
      {path:"cart",element:<Cart />},
      {path:"checkout",element:<ProtectedRoute>
        <CheckOut />
      </ProtectedRoute>}
       
      ,

  ]
  }
])
createRoot(document.getElementById('root')).render(

  <Provider store={store}>
    //<AuthProvider>
   // <CartProvider>
    <RouterProvider router={router}/>
  //</CartProvider>
  //</AuthProvider>
  </Provider>
  
)
