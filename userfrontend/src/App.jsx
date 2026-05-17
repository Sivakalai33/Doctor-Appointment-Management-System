import { Routes,Route,useLocation } from 'react-router-dom';
import { useState } from "react";
import Navbar from "./components/Navbar";


import Home from "./components/Home";
import DoctorCard from "./components/DoctorCard";


import PatientForm from './pages/PatientForm';
import AppointmentForm from './pages/AppointmentForm';

import LoginForm from "./pages/LoginForm";
import UserAppointment from './components/UserAppointment';

import DoctorAvailableForm from './pages/DoctorAvailableForm';
import DoctorAvailable from './components/DoctorAvailable';

import ViewAppointment from './components/ViewAppointment';
import PrescriptionForm from './pages/PrescriptionForm';



function App(){
    const [editDoctor, setEditDoctor] = useState(null); // set null initialization
    const [editPatient,setEditPatient]= useState(null); 
    const [editDoctorAvailable,setEditDoctorAvailable]= useState(null);
    const [docsearchlist,SetDocSearchList]=useState(null);
    const [onePatientAppointment,setOnePatientAppointment] =useState(null); //from viewappointment
    const location = useLocation(); 
    return (
        <>
            
            {/* ✅ Hide Navbar only on Home page */}
            {location.pathname !== "/" && <Navbar />}
            <div className='container'>
                <Routes>
                    <Route path='/' element={<Home />} />
                

                    <Route path="/doctorcard" element={<DoctorCard />} />

                    <Route path="/add_patient" element={<PatientForm editPatient = {editPatient} />} />

                    <Route path='/bookappointment' element={<AppointmentForm />} />

                    <Route path='/viewappointment' element={ <UserAppointment />} />

                    <Route path='/loginpage' element={ <LoginForm />} />
                    
                    


                    <Route path="/add_doc_availability" element={<DoctorAvailableForm  />} />

                    <Route path='/doctor_availability_page' element={<DoctorAvailable  />} />
                
                    <Route path='/doctor/viewappointment' element={<ViewAppointment   />} />

                    <Route path='/doctor/addprescription' element={<PrescriptionForm />} />
                </Routes>
            </div>

            
        </>
    )
}

export default App;