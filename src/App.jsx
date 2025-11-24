
import { BrowserRouter, Route, Routes } from 'react-router'
import './App.css'
import Home from './pages/CommonUser/Home/Home'
import CommonLayout from './pages/CommonUser/Layout/CommonLayout'
import Shop from './pages/CommonUser/Shop/Shop'
import AdminLayout from './pages/Admin/Layout/AdminLayout'
import Dashboard from './pages/Admin/Dashboard/Dashboard'
import MasnageOder from './pages/Admin/ManageOrder/ManageOder'
import Cart from './pages/CommonUser/Cart/Cart'

function App() {
 

  return (
  <div>
   <BrowserRouter>
   <Routes>
    {/* commonuser route */}
    <Route path ="/" element={<CommonLayout/>}>
    <Route index element={<Home/>}/>
    <Route path="/Shop" element={<Shop/>}/>
    <Route path="/Carts" element={<Cart/>}/>
   
    
    </Route>

     {/* Admin Route */}
    
    <Route path ="/Dashboard" element={<AdminLayout/>}>
    <Route index element={<Dashboard/>}/>
    <Route path="/Dashboard/manage.orders" element={<MasnageOder/>}/>
    </Route>



   </Routes>
   </BrowserRouter>
  </div>
  )
}

export default App
