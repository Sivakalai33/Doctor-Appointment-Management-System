import { useEffect, useState,useContext} from "react";
import { Link,useNavigate } from "react-router-dom";
import API from "../api/api";
import { AppContext } from "../context/AppContext";


export default function Navbar(){

    const { message, setMessage, messageType, setMessageType, addHistory,setDocSearchList } = useContext(AppContext);
    

    //const [docsearchlist,setDocSearchList]=useState("");  set in app bcz these data send to doctorlist form
    const [searchdoctor,SearchDoctor]=useState({
        searchname:"",
        searchfield:"",
    })
    const navigate = useNavigate()

    
    const handleInputChange = (field, value) => {
        SearchDoctor((prev) => ({
            ...prev,
            [field]: value
        }));
    };
     const handleSubmit= async (e)=>{
        e.preventDefault(); 
        const { searchname, searchfield } = searchdoctor;

        if (!searchname.trim() && !searchfield.trim()) {
            setMessage("Please Enter Doctor Name/Specialization");
            setMessageType("error");
            setTimeout(()=>{
                setMessage("");
            },3000) 
            return;
        }
        try{

            const resname= await API.post("/doctors/search",searchdoctor);
            setDocSearchList(resname.data);  //set that data to  setDocSearchList variable
            console.log("searching data:",resname.data);
            setTimeout(() => {
                navigate("/doctorcard");
            }, 100);
            //navigate("/doctorcard");

        }
        catch(error){
            const msg= error.response?.data?.message || error.message;
            console.error("Error searching doctor:",msg)
            setMessage(msg)
            setMessageType("error")
        }
        
     }

     

    
    const role = localStorage.getItem("l_role"); //it check user loged in -login page local storage
    const isLoggedIn = !!role //!role- not logged in(false), !!role- logged in(true)
    
    //for logout 
    const handleLogout = () =>{
        localStorage.removeItem("l_role")
        //localStorage.removeItem("user_id");
        navigate("/")
    }

    return(
        <>
        <nav>
            <Link to="/">Home</Link>
            <Link to="/add_patient">Register</Link>
            {role === "patient" && (
                <>
                {isLoggedIn && (
                    <>
                     <Link to="/doctorcard">Find A Doctor</Link>
                     <Link to="/viewappointment">View Appointment</Link>
                    </>
                )}
                <div className="login">
                    {!isLoggedIn ?(
                        <Link to="/loginpage" className="drlogin">Login</Link>
                    ):(
                    
                        <button className="drlogout" onClick={handleLogout}>Logout</button>
                    
                    )}
                </div>
                </>
            )}



            {role === "doctor" && (
                <>
                {isLoggedIn && (
                    <>
                    <Link to="/add_doc_availability" >Add Doctor Availability</Link>
                    <Link to="/doctor_availability_page">Doctors Availability</Link>
                    <Link to="/doctor/viewappointment">View Appointment</Link>
                    </>
                )}
                <div className="login">
                    {!isLoggedIn ?(
                        <Link to="/loginpage" className="drlogin">Login</Link>
                    ):(
                    
                        <button className="drlogout" onClick={handleLogout}>Logout</button>
                    
                    )}
                </div>
                </>
            )}
        </nav>
        {role === "patient" && (
        <>
            <form className="searchbox">
                    <br/><br/>
                    <div className="search">
                        <input type="text" value={searchdoctor.searchname} onChange={(e) => handleInputChange("searchname",e.target.value)} placeholder="Enter doctor name"/>
                        <input type="text" value={searchdoctor.searchfield} onChange={(e) => handleInputChange("searchfield",e.target.value)} placeholder="Enter doctor Specilization"/>
                        <button onClick={handleSubmit}>Submit</button>
                    </div>
            </form>
            <div className="news-text">
                <span>🩺Your Health, Our Priority</span>
            </div>
        </>
        )}
        </> 
    )
}

















