import HomePage from './screens/home.jsx'
import CartPage from './screens/cart.jsx'
import WishListPage from './screens/wishlist.jsx'
import NavBarPage from './screens/navBar.jsx'
import ProductDetails from './screens/productDetails.jsx'
import NotFoundPage from './screens/notFound.jsx'
import {Route , Routes} from 'react-router-dom'
// import CheckOutPage from './screens/checkout.jsx'
import './App.css'

function App() {
  return (
   <div>
    <NavBarPage/>
    <Routes>
      <Route path='/' element={<HomePage/>}/>
      <Route path='/cart' element={<CartPage/>}/>
      <Route path='/wishlist' element={<WishListPage/>}/>
      <Route path='/productDetails/:courseId' element={<ProductDetails/>}/>
      {/* <Route path='/checkout' element={<CheckOutPage/>}/> */}
      <Route path='*' element={<NotFoundPage/>}/>
    </Routes>
    
   </div>
  )
}

export default App
