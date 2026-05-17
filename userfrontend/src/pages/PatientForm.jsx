import { useEffect,useState,useContext } from "react";
import API from '../api/api';
import { useNavigate,Link } from "react-router-dom";
import { AppContext } from "../context/AppContext";


export default function PatientForm(){
    const { message, setMessage, messageType, setMessageType, addHistory,editPatient,setEditPatient } = useContext(AppContext);
    //single patient initialization
    const [patient,setPatient]=useState({
        u_name:"",
        u_gender:"",
        u_phone:"",
        u_dob:"",
        u_email:"",
        u_passwd:"",
        d_field:"",
        d_exp:"",
        d_qual:""
    });
    
    //patient list in array initialization
    const [patientList,setPatientList]=useState([]);



    //handle input
    const handleInputChange=(field,value)=>{
        setPatient(prev=>({
            ...prev,
            [field]:value
        }) );

    };

    const navigate=useNavigate()
    //submit patient
    const handleSubmit= async (e)=>{
        e.preventDefault();    //stops page reload & default form submission

        //validation each field of one patient
        if(!patient.u_name){
            setMessage("Enter patient name");
            setMessageType("error");
            return;
        }
        if(!patient.u_gender){
            setMessage("Select gender");
            setMessageType("error");
            return;
        }
        if(!patient.u_phone){
            setMessage("Enter Mobile number");
            setMessageType("error");
            return;
        }
        if(!patient.u_email){
            setMessage("Enter email id");
            setMessageType("error");
            return;
        }
        if(!patient.u_dob){
            setMessage("Enter Date of Birth");
            setMessageType("error");
            return;
        }
        if(!patient.u_passwd){
            setMessage("Enter password");
            setMessageType("error");
            return;
        }
        if (patient.l_role === "doctor") {

            if (!patient.d_field) {
                setMessage("Enter specialization");
                setMessageType("error");
                return;
            }

            if (!patient.d_qual) {
                setMessage("Enter qualification");
                setMessageType("error");
                return;
            }

            if (!patient.d_exp) {
                setMessage("Enter experience");
                setMessageType("error");
                return;
            }
        }
        
        
        try{

            if( editPatient ){
                const res=await API.put(`/patients/${patient.u_id}`,patient);
                setMessage(res.data.message)
                setMessageType("success");
                handleReset();

                setEditPatient(null);
                setTimeout(()=>{
                    navigate("/doctorcard");
                    setMessage("");
                },3000)  

            }
            else{
                const res = await API.post("/add_patient", patient);
                //add patient to patientList
                setPatientList(prev=>[...prev,res.data]);

                setMessage(res.data.message);
                setMessageType("success");
            
                // add history
                addHistory({
                    type: "ADD",
                    message: `${patient.u_name}`,
                    time: new Date().toLocaleString()
                });


                //reset form
                handleReset();
                navigate('/loginpage')
                setTimeout(()=>{
                   setMessage("") 
                },2000);
                
            }
        
        }
        catch(err){
            const errorMessage =
                err.response?.data?.message ||
                err.message ||
                "Error adding patient";
            setMessage(errorMessage);
            setMessageType("error");

        }
        
    };

    const handleReset = () => {
            setPatient({
                u_name: "", u_gender: "", u_phone: "", u_dob:"", u_email:"",u_passwd:"",d_exp:"",d_field:"",d_qual:""
            });

    };
    //for update process
    useEffect(() => {
        if (editPatient) {
            setPatient({
            ...editPatient,
            u_dob: editPatient.u_dob
                ? new Date(editPatient.u_dob).toISOString().split("T")[0]
                : ""
        });
        }
    }, [editPatient]);
    
    return (
       <>
       {message && (
            <div className={`message-box ${messageType}`}>
                    {message}
            </div>
        )}
       <div className="divbox">
            <form className={`divgrid ${patient.l_role === "doctor" ? "drform" : "patientform"}`}
              onSubmit={handleSubmit}>
                <h2>Registration</h2>

                <label className="docform">Role</label><br/>
                <select value={patient.l_role} onChange={(e)=>handleInputChange("l_role",e.target.value)}>
                    <option value="">Select Role</option>
                    <option value="patient">User</option>
                    <option value="doctor">Doctor</option>
                </select> <br/><br/>

                <label className="docform">Name</label><br/>
                <input type="text" value={patient.u_name} onChange={(e) => handleInputChange("u_name",e.target.value)} placeholder="Enter Name"/><br/><br/>

                <label className="docform">Gender</label><br/>
                
                <div className="radiochk">
                <label>
                <input type="radio" name="gender" value="Male" checked={patient.u_gender === "Male"} onChange={(e) => handleInputChange("u_gender",e.target.value)} className="docrad"/>
                Male</label>
                <label>
                <input type="radio" name="gender" value="Female" checked={patient.u_gender === "Female"} onChange={(e) => handleInputChange("u_gender",e.target.value)} className="docrad"/>
                Female</label>
                <label>
                <input type="radio" name="gender" value="Other"checked={patient.u_gender === "Other"} onChange={(e) => handleInputChange("u_gender",e.target.value)} className="docrad"/>
                Other</label>
                </div><br/>


                <label className="docform">Mobile Number</label><br/>
                <input type="tel"  maxLength={10} value={patient.u_phone} onChange={(e) => handleInputChange("u_phone",e.target.value)}  placeholder="Enter mobile no"/><br/><br/>

                <label className="docform">Date of Birth</label><br/>
                <input type="date" name="u_dob" value={patient.u_dob} onChange={(e) => handleInputChange("u_dob",e.target.value)} placeholder="Enter date of birth"/><br/><br/>

                <label className="docform">Email Id</label><br/>
                <input type="email" value={patient.u_email} onChange={(e) => handleInputChange("u_email",e.target.value)} placeholder="Enter email id"/><br/><br/>
                
                <label className="docform">Password</label><br/>
                <input type="password" name="u_passwd" value={patient.u_passwd} onChange={(e) => handleInputChange("u_passwd",e.target.value)} placeholder="Enter Password"/><br/><br/>


                
                { patient.l_role ==="doctor" && (
                  <>
                    <label className="docform">Specialization</label><br/>
                    <input type="text" name="d_field" value={patient.d_field} onChange={(e) => handleInputChange("d_field",e.target.value)} placeholder="Enter doctor field"/><br/><br/>

                    <label className="docform">Qualification</label><br/>
                    <input type="text" value={patient.d_qual} onChange={(e) => handleInputChange("d_qual",e.target.value)} placeholder="Enter doctor qualification"/><br/><br/>

                    <label className="docform">Experience</label><br/>
                    <input type="number" pattern="^[e]" value={patient.d_exp} onChange={(e)=>handleInputChange("d_exp",e.target.value)} 
                    onKeyDown={(e) => {if (["e", "E", "+", "-"].includes(e.key)) {e.preventDefault();} } } placeholder="Enter doctor experience"/><br/><br/>

                  </>
                )}
                <div className="dbtn">
                    <button type="submit" className="docsubbtn">
                       {editPatient ? 'Update' :'Add'}
                    </button>
                    <button type="button"className="docsubbtn" id="docresid" onClick={handleReset}>
                        Reset
                    </button>
                </div>
                 <div className="loginforget">
                    <p>Already have an account?  <Link to="/loginpage">Login</Link></p>  
                </div>
                
            </form>

         
       </div>

        
   
       </>
    );
}