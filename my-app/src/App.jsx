import { BrowserRouter, Routes, Route, Link } from 'react-router';
import Home from './peage/Home';
import Login from './peage/Login';
import Texekanq from './peage/texekanq';
import Bajinner from './peage/bajinner';



export default function App() {
  return (
    
    <BrowserRouter>
    

      {/* Routes */}
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<Login />} />
        <Route path="/texekanq" element={<Texekanq />} />
        <Route path="/bajinner" element={<Bajinner />} />
      </Routes>
    </BrowserRouter>
  )
} 