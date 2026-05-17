import { useEffect,useState,useContext } from "react";
import API from '../api/api';
import { AppContext } from "../context/AppContext";
import { useNavigate } from "react-router-dom";


export default function DoctorAvailableForm(){
    const navigate = useNavigate();
    const { message, setMessage, messageType, setMessageType, addHistory,setEditDoctorAvailable,editDoctorAvailable } = useContext(AppContext);

    const doc_id = localStorage.getItem("d_id");
    //single doctor initialization
    const [availability,setDoctorAvailable]=useState({
        d_id:doc_id || "",
        d_avail_days:"",
        d_start_time:"",
        d_end_time:"",
        d_consult_fee:"",
        d_status:"available"
    });

    const [mode, setMode] = useState("custom");
    
    //doctor list in array initialization
    const [doctorAvailableList,setDoctorAvailableList]=useState([]);

   


    //handle input
    const handleInputChange=(field,value)=>{
        setDoctorAvailable(prev=>({
            ...prev,
            [field]:value
        }) );

    };

    //submit doctor
    const handleSubmit= async (e)=>{
        e.preventDefault();    //stops page reload & default form submission

        //validation ech field of one doctor
        if(!doc_id){
            setMessage("Please login again");
            setMessageType("error");

            setTimeout(()=>{
                 navigate("/loginpage");
                 setMessage(""); // Clear message after navigation
            },2500)
           
            return;
        }
        if(!availability.d_avail_days){
            setMessage("Enter Doctor Available Days");
            setMessageType("error");
            return;
        }
        if(!availability.d_start_time){
            setMessage("Enter Start time");
            setMessageType("error");
            return;
        }
        if(!availability.d_end_time){
            setMessage("Enter End time");
            setMessageType("error");
            return;
        }

        if(!availability.d_consult_fee){
            setMessage("Enter Consultation Fees");
            setMessageType("error");
            return;
        }
     
        

        try{
            //update form
            if (editDoctorAvailable) {
                const res = await API.put(`/doctor_availability/${availability.a_id}`, availability);
                setMessage(res.data.message);
                setMessageType("success")
                handleReset();
                
                setEditDoctorAvailable(null);
                setTimeout(()=>{
                    navigate("/doctor_availability_page")
                    setMessage("")
                },3000)  
            }
            else{  
                const res = await API.post("/add_doc_availability", availability);
        
                //add doctor available status to doctoravailableList
                setDoctorAvailableList(prev=>[...prev,res.data.data]);

                
                setMessage(res.data.message);
                setMessageType("success");
                setTimeout(() => {
                    setMessage("");
                }, 3000);
                

                // add history
                addHistory({
                    type: "ADD",
                    message: `Doctor availability added (${availability.d_avail_days})`,
                    time: new Date().toLocaleString()
                });
                
                //reset form
                handleReset();

                setTimeout(()=>{
                    navigate('/doctor_availability_page')
                },2500);


            }
        }
        catch(err){
            const errorMessage =
                err.response?.data?.message ||
                err.message ||
                "Error adding doctor";

            setMessage(errorMessage);
            setMessageType("error");
        }
        
        
    };

    const handleReset = () => {
            setDoctorAvailable({
                d_avail_days: "", d_start_time: "", d_end_time: "", d_consult_fee: ""
            });

    };

    //for update process
    useEffect(() => {
        if (editDoctorAvailable) {
            setDoctorAvailable({
                ...editDoctorAvailable, 
                d_start_time: editDoctorAvailable.d_start_time
                ? editDoctorAvailable.d_start_time.slice(0, 5)
                : "",

                d_end_time: editDoctorAvailable.d_end_time
                ? editDoctorAvailable.d_end_time.slice(0, 5)
                : ""
            
            });
        }
    }, [editDoctorAvailable]);

 
    //const days = ["Monday","Tuesday","Wednesday","Thursday","Friday","Saturday","Sunday","MON-FRI","SAT-SUN","ALL","MON-SAT"];
    return (

       <>
       {message && (
            <div className={`message-box ${messageType}`}>
                {message}
            </div>
        )}
        
       <div className="divbox">
            <form className="divgrid" id="docavailform" onSubmit={handleSubmit}>
                <h2>ADD DOCTOR AVAILABLITY</h2>

                <label className="docform">Id</label><br/>
                <input type="number" value={doc_id} placeholder="Enter doctor id" readOnly/><br/><br/>

                <label className="docform">Working Days</label><br/><br/>       
                <label className="docform"><b>Quick Select</b></label><br/>
                <div className="radiochk">
                    <label>
                        <input type="radio" name="dayMode" className="docrad"
                        checked={mode === "quick" && availability.d_avail_days === "Monday-Friday"}
                        onChange={() => { setMode("quick");  handleInputChange("d_avail_days", "Monday-Friday") }}   />
                        Mon-Fri
                    </label>

                    <label>
                        <input type="radio" name="dayMode" className="docrad"
                        checked={mode === "quick" && availability.d_avail_days === "Saturday-Sunday"}
                        onChange={() => { setMode("quick"); handleInputChange("d_avail_days", "Saturday-Sunday");}} />
                        Sat-Sun
                    </label>

                    <label className="docform">
                        <input type="radio" name="dayMode" className="docrad"
                        checked={mode === "quick" && availability.d_avail_days === "Monday-Sunday"}
                        onChange={() => { setMode("quick"); handleInputChange("d_avail_days", "Monday-Sunday");}} />
                        All
                    </label>

                    <label className="docform">
                        <input type="radio" name="dayMode" className="docrad"
                        checked={mode === "quick" && availability.d_avail_days === "Monday-Saturday"}
                        onChange={() => { setMode("quick"); handleInputChange("d_avail_days", "Monday-Saturday"); }}/>
                        Mon-Sat
                    </label>
                </div> <br/>
                <label className="docform"><b>Custom Days</b></label><br/>

                {["Monday","Tuesday","Wednesday","Thursday","Friday","Saturday","Sunday"].map(day => {
                    const selectedDays = availability.d_avail_days
                    ? availability.d_avail_days.split(",") : [];

                return (
                        <label key={day} className="docform">
                        <input type="checkbox" className="docrad" disabled={mode === "quick"} checked={selectedDays.includes(day)}
                                onChange={(e) => { setMode("custom"); 
                    
                                let updatedDays = [...selectedDays];

                                if (e.target.checked) {
                                    updatedDays.push(day);
                                } 
                                else {
                                    updatedDays = updatedDays.filter(d => d !== day);
                                }

                                handleInputChange("d_avail_days", updatedDays.join(","));
                                }}
                        />
                        {day}
                        </label>
                );
            })}

                <br/><br/>
                <label className="docform">Start Time</label><br/>
                <input type="time" value={availability.d_start_time} onChange={(e) => handleInputChange("d_start_time",e.target.value)} placeholder="Enter doctor available start time"/><br/><br/>

                <label className="docform">End Time</label><br/>
                <input type="time" name="d_field" value={availability.d_end_time} onChange={(e) => handleInputChange("d_end_time",e.target.value)} placeholder="Enter doctor available end time"/><br/><br/>

                <label className="docform">Consultation Fees</label><br/>
                <input type="number" pattern='[0-9]*' value={availability.d_consult_fee} onChange={(e) => handleInputChange("d_consult_fee",e.target.value)} placeholder="Enter doctor consultation fees"/><br/><br/>

                <label className="docform">Status</label><br/>
                <select id="selectform" value={availability.d_status} onChange={(e) => handleInputChange("d_status", e.target.value)}>
                    <option value="Available">Available</option>
                    <option value="Not Available">Not Available</option>
                </select><br/><br/>

                <div className="dbtn">
                    <button type="submit" className="docsubbtn">
                       {editDoctorAvailable ? "Update" : "Add"}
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