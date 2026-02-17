import { BrowserRouter, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";

import Home from "./pages/Home";
import Login from "./pages/Login";
import DonorForm from "./pages/DonorForm";
import GetBlood from "./pages/GetBlood";
import DonorInfo from "./pages/DonorInfo";


function App() {
  return (
    <BrowserRouter>
    <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<Login />} />
        <Route path="/donor" element={<DonorInfo />} />
        <Route path="/donor-form" element={<DonorForm />} />
        <Route path="/findblood" element={<GetBlood />} />
        <Route path="/donor-info"element={<DonorInfo/>}/>
        
      </Routes>
    </BrowserRouter>
  );
}

export default App;
