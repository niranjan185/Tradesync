import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
// import './index.css'
import App from './App.jsx'
import { BrowserRouter ,Routes,Route} from "react-router-dom";
import "@fortawesome/fontawesome-free/css/all.min.css";
import Homepage from "./landing_page/home/Homepage.jsx";
import Signup from "./landing_page/signup/Signup.jsx";
import AboutPage from "./landing_page/about/AboutPage";
import ProductPage from "./landing_page/products/ProductPage";
import PricingPage from "./landing_page/pricing/PricingPage";
import SupportPage from "./landing_page/support/SupportPage";
import Navbar from './landing_page/Navbar.jsx';
import Footer from './landing_page/Footer.jsx';
import Notfound from './landing_page/Notfound.jsx';
createRoot(document.getElementById('root')).render(
  // <StrictMode>
  <>
  <BrowserRouter>
    <Navbar/>
  <Routes>
    <Route path="/" element={<Homepage/>}></Route>
    <Route path="/signup" element={<Signup/>}></Route>
    <Route path="/about" element={<AboutPage/>}></Route>
    <Route path="/product" element={<ProductPage/>}></Route>
    <Route path="/pricing" element={<PricingPage/>}></Route>
    <Route path="/support" element={<SupportPage/>}></Route>
     <Route path="*" element={<Notfound/>}></Route>
  </Routes>
  </BrowserRouter>
  <Footer/>
  </>
  // </StrictMode>,
)
