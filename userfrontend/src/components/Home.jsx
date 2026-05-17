import { useEffect, useState } from "react";
import API from "../api/api";
import { useNavigate } from "react-router-dom";
//import firImg from "../assets/fir.png";
//import firImg from "../assets/hos1.jpg"
export default function Home(){
    

 
   const navigate = useNavigate();

return (
    <div className="home3">

      {/* Overlay Content */}
      <div className="overlay">
        <h1>Doctor Appointment Management System</h1>
        <p>Book appointments anytime, anywhere</p>

        <div className="btn-group">
          <button onClick={() => navigate("/loginpage")}>Login</button>
          <button onClick={() => navigate("/add_patient")}>Register</button>
        </div>
      </div>

    </div>
    
    
  );
}


        
