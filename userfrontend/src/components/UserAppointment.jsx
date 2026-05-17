import { useEffect,useState,useContext } from "react";
import API from "../api/api";
import { useNavigate,useNavigation } from "react-router-dom";
import { AppContext } from "../context/AppContext";

export default function UserAppointment(){
    const [patientAppointmentList,setPatientAppoinmentList] =useState([]);
    
    const { message, setMessage, messageType, setMessageType, addHistory,setOnePatientAppoinment } = useContext(AppContext);
    

    /* fetch all appointments */
    useEffect(()=>{
        fetchPatientAppointment();
    },[])

    const fetchPatientAppointment = async () => {
        try{
            const res = await API.get("/patient/viewappointment");
            setPatientAppoinmentList(res.data);
        }
        catch(error){
            const msg= error.response?.data?.message || error.message;
            console.error("Error fetching user appointment:",msg)
            setMessage(msg)
            setMessageType("error")
        }
    };


    const navigate=useNavigate(); // for page navigation with data



    return (
        <>
            {message && (
            <div className={`message-box ${messageType}`}>
                {message}
            </div>
            )}
            <div className="tablist">
                <table border="1" cellPadding="7">
                    <thead>
                    <tr>
                        <th>Prescription Id</th>
                        <th>Doctor Name</th>
                        <th>Symptoms</th>
                        <th>Appointment Date</th>
                        <th>Appointment time</th>
                        <th>Diagnosis</th>
                        <th>Medicine</th>
                        <th>Advice</th>
                        <th>Status</th>
                    </tr>
                    </thead>
                     <tbody>
                    {
                        patientAppointmentList.map((appointment,index)=>(
                            <tr key={index} className="doctable">
            
                                    <td>{appointment.pres_id}</td>
                                    <td>{appointment.d_name}</td>
                                    <td>{appointment.symptoms}</td>
                                    <td>{appointment.ap_date}</td>
                                    <td>{appointment.ap_time}</td>
                                    <td>{appointment.diag}</td>
                                    <td>{appointment.medicines}</td>
                                    <td>{appointment.advice}</td>
                                    <td>{appointment.status}</td>
                            </tr>
                            

                        ))
                    }
                </tbody>
                </table>




            </div>
  
        </>

    )

}