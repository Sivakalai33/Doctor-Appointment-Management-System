import { useEffect,useState,useContext } from "react";
import API from "../api/api";
import { useNavigate,useNavigation } from "react-router-dom";
import { AppContext } from "../context/AppContext";

export default function ViewAppointment(){
    const [doctorAppointmentList,setDoctorAppoinmentList] =useState([]);
    
    const { message, setMessage, messageType, setMessageType, addHistory } = useContext(AppContext);



    /* fetch all appointments */
    useEffect(()=>{
        fetchDoctorAppointment();
    },[])

    const fetchDoctorAppointment = async () => {
        try{
            const res = await API.get("/doctor/viewappointment");
            console.log("API DATA:", res.data); 
            setDoctorAppoinmentList(res.data);
        }
        catch(error){
            const msg= error.response?.data?.message || error.message;
            console.error("Error fetching all patient list:",msg)
            setMessage(msg)
            setMessageType("error")
        }
    };


    const navigate=useNavigate(); // for page navigation with data


    /* status confirmed */
    const handleConfirm = async (ap_id)=>{
        if(!window.confirm("Are you sure?")) return;
        try{
            const res= await API.put("/doctor/confirmappointment/"+ap_id)
            //setDoctorAppoinment(res.data);
            setMessage(res.data.message);
            setMessageType("success");
            fetchDoctorAppointment();
            setTimeout(() => {
                    setMessage("");
            }, 3000);
        }
        catch(error){
            const msg= error.response?.data?.message || error.message;
            console.error("Failed to confirm appointment",msg)
            setMessage(msg)
            setMessageType("error")
        }

   }

   /*status change to cancelled when clicked cancel btn */
   const handleCancel = async (ap_id)=>{
        if(!window.confirm("Are you sure?")) return;
        try{
            console.log(ap_id)
            const res= await API.put("/doctor/cancelappointment/"+ap_id)
            //setDoctorAppoinment(res.data);
            setMessage(res.data.message);
            setMessageType("success");
            fetchDoctorAppointment();
            setTimeout(() => { 
                    setMessage("");
            }, 3000);
        }
        catch(error){
            const msg= error.response?.data?.message || error.message;
            console.error("Failed to cancel appointment:",msg)
            setMessage(msg)
            setMessageType("error")
        }

   }

   /*status change to completed when clicked cancel btn */
   const handleCompleted = async (ap_id)=>{
        if(!window.confirm("Are you sure?")) return;
        try{
            const res= await API.put("/doctor/completeappointment/"+ap_id)
            //setDoctorAppoinment(res.data);
            setMessage(res.data.message);
            setMessageType("success");
            fetchDoctorAppointment();
            setTimeout(() => {
   
                    setMessage("");
            }, 3000);
        }
        catch(error){
            const msg= error.response?.data?.message || error.message;
            console.error("Failed to complete appointment",msg)
            setMessage(msg)
            setMessageType("error")
        }
   }

   /*status change to completed when clicked cancel btn */
    const handlePrescription = async (appointment)=>{
        if(!window.confirm("Are you sure?")) return;
        try{
            console.log(appointment);
            navigate("/doctor/addprescription",{ state:{appointment} })
            
        }
        catch(error){
            const msg= error.response?.data?.message || error.message;
            console.error("Failed to add prescription:",msg)
            setMessage(msg)
            setMessageType("error")
        }

   }

   

    console.log("List:", doctorAppointmentList);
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
                        <th>Patient Name</th>
                        <th>Patient Mobile No</th>
                        <th>Symptoms</th>
                        <th>Appointment Date</th>
                        <th>Appointment time</th>
                        <th>Status</th>
                        <th>Action</th>
                    </tr>
                    </thead>
                     <tbody>
                    {
                        doctorAppointmentList.map((appointment,index)=>(
                            <tr key={index} className="doctable">
                                
                                    <td>{appointment.p_name}</td>
                                    <td>{appointment.p_phone}</td>
                                    <td>{appointment.symptoms}</td>
                                    <td>{appointment.ap_date}</td>
                                    <td>{appointment.ap_time}</td>
                                    <td>{appointment.status}</td>
                                    <td>
                                        <div className="actionsbtn">
                                            {appointment.status === "Booked" && (
                                            <>
                                                <button className="debtn" onClick={()=>handleConfirm(appointment.ap_id)}>
                                                    Confirm
                                                </button>
                                            
                                                <button onClick={()=>handleCancel(appointment.ap_id)}>Cancel</button>
                                            </>
                                            )}

                                            {appointment.status === "Confirmed" && (
                                            <>
                                                <button className="debtn" onClick={()=>handlePrescription(appointment)}>
                                                    Presciption
                                                </button>

                                            </>
                                            )}

                                            {appointment.status === "Prescription added" && (
                                            <>
                                                <button onClick={()=>handleCompleted(appointment.ap_id)}>Completed</button>
                                            </>
                                            )}
                                            
                                            
                                        </div>
                                    </td>
                            </tr>
                            

                        ))
                    }
                </tbody>
                </table>




            </div>
  
        </>

    )

}