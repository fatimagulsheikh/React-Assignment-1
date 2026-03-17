import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'

import App from './App.jsx'
import 'bootstrap/dist/css/bootstrap.min.css';
import CustomNavbar from './components/Navbar.jsx';
import Footer from './components/Footer.jsx';


createRoot(document.getElementById('root')).render(
 
<div>
  <CustomNavbar />
    <App />
    <Footer />
</div>
  
)