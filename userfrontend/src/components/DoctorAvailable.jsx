import { useEffect,useState,useContext } from "react";
import API from "../api/api";
import { useNavigate } from "react-router-dom";
import { AppContext } from "../context/AppContext";

export default function DoctorAvailable(){
    const [doctorAvailableList,setDoctorAvailableList] =useState([]);
    //const [editDoctorAvailable,setEditDoctorAvailable]= useState(null);
   const { message, setMessage, messageType, setMessageType, addHistory,setEditDoctorAvailable } = useContext(AppContext);


    /* fetch all doctors */
    useEffect(()=>{
        fetchDoctors();
    },[])

    
    const fetchDoctors = async () => {
        try{
            const res = await API.get("/doctor_availability");
            //console.log(res.data)
            setDoctorAvailableList(res.data || [])
        }
        catch(error){
            const msg= error.response?.data?.message || error.message;
            console.error("Error fetching doctor availability:",msg)
            setMessage(msg)
            setMessageType("error")
        }
    };

   


    /* delete doctor when clicked delete button */
    const handleDelete = async (a_id) =>{
        if (!window.confirm("Are you sure?")) return;
        try{
            const result=await API.delete("/doctor_availability/"+a_id);
            setDoctorAvailableList(prev => prev.filter(doc => doc.a_id !== a_id));
            setMessage(result.data.message);
            setMessageType("success")
            setTimeout(() => {
                    setMessage("");
            }, 3000);
            
        }
        catch(error){
            const msg = error.response?.data?.message || error.message;
            console.error("Error deleting doctor availability:", msg);
            setMessage(msg);
            setMessageType("error");
            setTimeout(() => {
                    setMessage("");
            }, 5000);
        }
    };

     const navigate=useNavigate(); // for page navigation with data

    /* Edit patient */
    const handleEdit = async (a_id) =>{
        if (!window.confirm("Are you sure?")) return;
        try{
            const onedoc=await API.get("/doctor_availability/"+a_id);     
            setEditDoctorAvailable(onedoc.data);
            navigate("/add_doc_availability");      //go to add_doctor_available form

        }
        catch(error){
            const msg = error.response?.data?.message || error.message;
            console.error("Error fetching doctor availability:", msg);
            setMessage(msg);
            setMessageType("error");
        }
    }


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
                        <th>No</th>
                        <th>Available Days</th>
                        <th>Working Time</th>
                        <th>Consultation Fees</th>
                        <th>Status</th>
                        <th>Action</th>
                    </tr>
                    </thead>
                     <tbody>
                    {
                        doctorAvailableList?.map((doc,index)=>(
                            <tr key={index} className="doctable">
                                
                                    <td>{doc.a_id}</td>
                                    <td>{doc.d_avail_days}</td>
                                    <td>{doc.d_start_time}-{doc.d_end_time}</td>
                                    <td>{doc.d_consult_fee}</td>
                                    <td>{doc.d_status}</td>
                                
                                    <td>
                                        <div className="actionsbtn">
                                            <button className="debtn" onClick={()=>handleEdit(doc.a_id)}>Edit</button>
                                            <button onClick={()=>handleDelete(doc.a_id)}>Delete</button>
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