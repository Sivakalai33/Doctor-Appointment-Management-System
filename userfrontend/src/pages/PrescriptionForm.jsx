import { useEffect,useState,useContext } from "react";
import API from '../api/api';
import { useNavigate,useLocation } from "react-router-dom";
import { AppContext } from "../context/AppContext";

export default function PrescriptionForm(){
    const { message, setMessage, messageType, setMessageType, addHistory } = useContext(AppContext);
 
    //get data from viewappointment page to transfer here
    const location= useLocation()
    const pres=location.state?.appointment;
    //const docdet=location.state?.

    const [count, setCount] = useState(0);   //for medicine input field

    //single doctor initialization
    const [prescription,setPrescription]=useState({
        ap_id:pres?.ap_id || "",
        d_id: pres?.d_id || "",
        d_name:pres?.d_name || "",
        p_name:pres?.p_name || "",
        symptoms:pres?.symptoms || "",
        diag:"",
        medicines:"",
        advice:"",
    });
    
    useEffect(()=>{
        console.log(prescription);
    },[prescription])

    //handle input
    const handleInputChange=(field,value)=>{
        setPrescription(prev=>({
            ...prev,
            [field]:value
        }) );

    };


    
    const navigate=useNavigate();

    //submit Prescription
    const handleSubmit= async (e)=>{
        e.preventDefault();    //stops page reload & default form submission

        //validation ech field of one doctor
        if(!prescription.diag){
            setMessage("Enter diagnosis");
            setMessageType("error");
            return;
        }
        if(!prescription.medicines){
            setMessage("Enter Medicines");
            setMessageType("error");
            return;
        }

        try{
            
            const res = await API.post("/doctor/addprescription", {
                ...prescription,
                p_id:pres?.p_id,
                d_id:pres?.d_id

            });
            setMessage(res.data.message);
            
            setMessageType("success");

            // add history
            addHistory({
                type: "ADD",
                message: `${prescription.pres_id}`,
                time: new Date().toLocaleString()
            });

            handleReset();

            setTimeout(()=>{
                navigate("/doctor/viewappointment");
                setMessage("");
            },3000)  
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
            setPrescription({
                ap_id:"",d_name:"",p_name:"",diag:"",medicines:"",advice:""
            });
    };

  
    
    return (
       <>
       {message && (
            <div className={`message-box ${messageType}`}>
                    {message}
            </div>
        )}
       <div className="divbox">
            <form className="divgrid" onSubmit={handleSubmit} >
                <h2>ADD PRESCRIPTION</h2>
                <label className="docform">Appointment Id</label><br/>
                <input type="text" value={prescription.ap_id || ""} readOnly /><br/><br/>

                <label className="docform">Doctor Name</label><br/>
                <input type="text" value={prescription.d_name || ""} readOnly /><br/><br/>

                <label className="docform">Patient Name</label><br/>
                <input type="text" value={prescription.p_name || ""} readOnly /><br/><br/>
                
                <label className="docform">Symptoms</label><br/>
                <input type="text" value={prescription.symptoms || ""} readOnly /><br/><br/>

                
                <label className="docform">Diagnosis</label><br/>
                <input type="text" name="d_field" value={prescription.diag} onChange={(e) => handleInputChange("diag",e.target.value)} placeholder="Enter Diagnosis"/><br/><br/>

                <label className="docform">Medicines</label><br/>
                <input type="text" value={prescription.medicines} onChange={(e) => handleInputChange("medicines",e.target.value)} placeholder="Enter medicines"/><br/><br/>

                <label className="docform">Advice</label><br/>
                <input type="text" value={prescription.advice} onChange={(e)=>handleInputChange("advice",e.target.value)} placeholder="Enter doctor advice"/><br/><br/>

                <div className="dbtn">
                    <button type="submit" className="docsubbtn">
                       Submit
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