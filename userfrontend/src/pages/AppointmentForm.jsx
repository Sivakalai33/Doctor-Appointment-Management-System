import { useEffect,useState,useContext } from "react";
import API from '../api/api';
import { useLocation,useNavigate } from "react-router-dom";
import { AppContext } from "../context/AppContext";

export default function AppointmentForm(){
    const { message, setMessage, messageType, setMessageType, addHistory,onePatientAppointment } = useContext(AppContext);
    
    //take the input from doctor available list(doctorcard)
    const location = useLocation();
    const doc = location.state?.doc;

    const navigate=useNavigate()

    //single appointment initialization
    const [appointment,setAppointment]=useState({
        d_id: doc?.d_id ||"",
        symptoms:"",
        ap_date:"",
        ap_time:""
    });

    const [appointmentList,setappointmentList]=useState([]);

    //handle input
    const handleInputChange=(field,value)=>{
        setAppointment(prev=>({
            ...prev,
            [field]:value
        }) );

    };
        

    //book appointment
    const handleBook= async (e)=>{
        e.preventDefault();    //stops page reload & default form submission

        if(!appointment.symptoms){
            setMessage("Enter symptoms");
            setMessageType("error");
            return;
        }
        if(!appointment.ap_date){
            setMessage("Select appointment date");
            setMessageType("error");
            return;
        }
        if(!appointment.ap_time){
            setMessage("Select appointment time");
            setMessageType("error");
            return;
        }
        
        
    
        try{
            //send data to db
            if( onePatientAppointment ){
                const res=await API.put(`/appointment/${appointment.ap_id}`,appointment);
                setMessage(res.data.message);
                setMessageType("success");
                
                handleReset();

                //setOnePatientAppointment(null);
                setTimeout(()=>{
                    navigate("/viewappointment");
                    setMessage("");
                },3000)  

            }
            else{
                //console.log(doc.d_id)
                const res= await API.post("/addappointment", 
                    {   ...appointment, d_id: doc.d_id,
                        d_avail_days:availableDays
                    });
            
                    //setAppointmentList(prev=>[...prev,res.data]);
            
                setMessage(res.data.message);
                setMessageType("success");
                //setOnePatientAppointment(null);
                
                      
                // add history
                addHistory({
                    type: "ADD",
                    message: `${appointment.ap_id}`,
                    time: new Date().toLocaleString()
                });

                handleReset();
                 navigate("/doctorcard");
                setTimeout(()=>{
                   
                    setMessage("");
                },3000)
                

               
                }
        }
        catch(err){
            const errorMessage =
                err.response?.data?.message ||
                err.message ||
                "Error booking appointment";
            setMessage(errorMessage);
            setMessageType("error");
            setTimeout(()=>{
                    setMessage("");
            },3000)  
            
        }
        
       
    };

    const handleReset = () => {
            setAppointment({
                symptoms:"",ap_date:"",ap_time:""
            });
    };

    

    
    //handle d_name input field
    useEffect(()=>{
        if (onePatientAppointment)  {
            setAppointment(onePatientAppointment);   // EDIT
        } 
        else if(doc){
            setAppointment(prev=>({
                ...prev,
                d_id:doc.d_id,           //CREATE
                d_name:doc.d_name,
                d_field:doc.d_field,
                //d_avail_time:doc.d_start_time
                symptoms: "",
                ap_date: "",
                ap_time: ""
            }));
        }
    },[doc, onePatientAppointment]);


    const getDaysFromRange = (range) => {
        const allDays=["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"];
        
        if (!range) return [];

        if (range.includes("-")){ 
            const [start,end] = range.split("-");
            const startIndex = allDays.indexOf(start)
            const endIndex = allDays.indexOf(end);
            return allDays.slice(startIndex,endIndex+1)
        }
        //singleday
        return [range];
        
    }
    /* for dropdown days */
    const availableDays=getDaysFromRange(doc?.d_avail_days);
    const today = new Date().toISOString().split("T")[0];

   
    
    return (
       <>
       {message && (
            <div className={`message-box ${messageType}`}>
                    {message}
            </div>
        )}
       <div className="divbox">
            <form className="divgrid" id="appointment" onSubmit={handleBook}>
                <h2>BOOK APPOINTMENT</h2>
                <label className="docform">Doctor Name</label><br/>
                <input type="text" value={appointment.d_name || ""} readOnly /><br/><br/>

                <label className="docform">Doctor Specialization</label><br/>
                <input type="text" value={appointment.d_field || ""} readOnly /><br/><br/>

                <label className="docform">Symptoms</label><br/>
                <input type="text" value={appointment.symptoms} onChange={(e) => handleInputChange("symptoms",e.target.value)} placeholder="Ex:Headache/Cough"/><br/><br/>

                <label className="docform">Booking Date</label><br/>
                <input type="date" min={today} value={appointment.ap_date || ""} onChange={(e)=>handleInputChange('ap_date',e.target.value)}  /><br/><br/>
                
                <label className="docform">Time</label><br/>
                { doc && (
                <select name="docform" value={appointment.ap_time || ""}  onChange={(e) => handleInputChange("ap_time", e.target.value)}>
                    <option value="">Select Time</option>
                    { doc.slots?.map((slot,index)=>(
                    <option key={index} value={`${slot.start_time}-${slot.end_time}`}>{slot.start_time} - {slot.end_time}</option>
                    ))}
                </select>
                )}
                <br/><br/>
                

                <div className="dbtn">
                    <button type="submit" className="docsubbtn" >
                       { onePatientAppointment ? 'Update' :'Book'}
                    </button>
                    <button type="button"className="docsubbtn" id="docresid" onClick={handleReset}>
                        Reset
                    </button>
                </div>
            </form>
                
       </div>

        
   
       </>
    );
}