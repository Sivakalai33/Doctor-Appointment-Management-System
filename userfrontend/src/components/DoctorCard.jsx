import { useEffect,useState,useContext } from "react";
import { useNavigate,useNavigation } from "react-router-dom";
import API from "../api/api";
import { AppContext } from "../context/AppContext";


/*doctor list display */
export default function Doctors(){
    const { message, setMessage, messageType, setMessageType, addHistory,docSearchList } = useContext(AppContext);
    
    const [doctorList,setDoctorList]=useState([]);
    
    useEffect(()=>{
        fetchDoctors();
    },[]);
 

    const fetchDoctors = async () => {
        try{
            const res = await API.get("/doctorcard")
            setDoctorList(res.data)
            
        }
        catch(error){
            const msg= error.response?.data?.message || error.message;
            console.error("Error fetching doctors:",msg)
            setMessage(msg)
            setMessageType("error")
        }
    };

    //const displayList = docSearchList && docSearchList.length > 0 ? docSearchList : doctorList;
    const displayList = docSearchList !== null ? docSearchList : doctorList;
    const navigate=useNavigate()
    const handleBook= (doc)=>{
        //e.preventDefault();
        console.log("Sending doctor:", doc.d_id);   
        navigate("/bookappointment/",{ state: { doc } });

    }
    useEffect(()=>{
        console.log(displayList);
    },[displayList])
    return (
        <>
            {message && (
            <div className={`message-box ${messageType}`}>
                {message}
            </div>
            )}
            <h2>Doctor List</h2>
            <div className="doclist">
                {displayList.map((doc,index)=>(
                    <div key={index} className="card">
                        <div className="withcard">
                            <p><b>Name : </b>{doc.d_name}</p>
                            <p><b>Qualification : </b> {doc.d_qual}</p>
                            <p><b>Gender : </b> {doc.d_gender}</p>
                            <p><b>Specialization : </b> {doc.d_field}</p>
                            <p><b>Experience : </b> {doc.d_exp}+ years</p>
                            <p><b>Working Days : </b> {doc.d_avail_days}</p>
                           <div>
                                <b>Timing : </b>
                                {doc.slots?.length === 1 ? (
                                    <span>
                                        {doc.slots[0].start_time} - {doc.slots[0].end_time}
                                    </span>
                                ) : (
                                <div className="slot-grid">
                                    {doc.slots?.map((slot, i) => (
                                        <div key={i} className="slot-box">
                                            {slot.start_time} - {slot.end_time}
                                        </div>
                                    ))}
                                </div>
                                )}
                            </div>
                            <p><b>Consulation Fees : </b> {doc.d_consult_fee}</p>
                            <p><button className="book" onClick={()=>handleBook(doc)} >Book Appointment</button></p>
                        </div>
                    </div>
                ))
                
                }
                {docSearchList !== null && displayList.length === 0 && (
                <p>No doctors found</p>
                 )}
            </div>
        </>
    )
}


