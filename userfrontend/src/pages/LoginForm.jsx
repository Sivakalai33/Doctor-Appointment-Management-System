import { useEffect,useState } from "react";
import API from '../api/api';
import { Link,useNavigate } from "react-router-dom";


export default function LoginForm(){

    //single login initialization
    const [logindata,setLoginData]=useState({
        email:"",
        passwd:"",
        l_role:"",
        
    });
    
    //login list in array initialization
    const [loginList,setLoginList]=useState([]);

   


    //handle input
    const handleInputChange=(field,value)=>{
        setLoginData(prev=>({
            ...prev,
            [field]:value
        }) );

    };

    const navigate=useNavigate()
    //submit patient
    const handleSubmit= async (e)=>{
        e.preventDefault();    //stops page reload & default form submission

        //validation each field of one login user
        if(!logindata.email){
            alert("Enter Email Id");
            return;
        }
        if(!logindata.passwd){
            alert("Enter Password");
            return;
        }
        if(!logindata.l_role){
            alert("Select Role");
            return;
        }
        

        try{
            const res = await API.post("/loginpage", logindata);
            const { l_role,p_id,d_id } = res.data.data;
            
            localStorage.setItem("l_role", l_role); //identity for loggedin and using for navbar
            if (l_role === "doctor") {
                localStorage.setItem("d_id", d_id);  // 🔥 IMPORTANT
            }
            alert(res.data.message); 
            //reset form
            handleReset();
            
            // ✅ redirect based on role
            if (l_role === "patient") {
                navigate("/doctorcard");
            } else if (l_role === "doctor") {
                navigate("/doctor/viewappointment");
            } 
            


        } 
        catch(err){
            alert(err.response?.data?.message);    

        }
        
    };

    const handleReset = () => {
            setLoginData({
                 email:"",passwd:"",l_role:"",
            });

    };

    
    return (
       <>
       <div className="loginbox">
            <form className="divgrid" id="loginform" onSubmit={handleSubmit}>
                <h2>Login</h2>
               
                <label className="docform">Email Id</label><br/>
                <div className="input-box">
                    <i className="fa fa-envelope"></i>
                    <input type="email" name="email" value={logindata.email} onChange={(e) => handleInputChange("email",e.target.value)} placeholder="xxx@gmail.com"/><br/><br/>
                </div>

                <label className="docform">Password</label><br/>
                <div className="input-box">
                    <i className="fa fa-lock"></i>
                    <input type="password" name="passwd" value={logindata.passwd} onChange={(e) => handleInputChange("passwd",e.target.value)} placeholder="Enter Password"/><br/><br/>
                </div>
                
                <label className="docform">Role</label><br/>
                <select onChange={(e)=>handleInputChange("l_role",e.target.value)}>
                    <option value="">Select Role</option>
                    <option value="patient">User</option>
                    <option value="doctor">Doctor</option>
                </select> <br/><br/>

                <div className="loginforget">
                    <Link to="/add_patient"><b>Sign Up</b></Link>
                    <Link to="#"><b>Forgot password?</b></Link>   
                </div>
                <div className="dbtn">
                    <button type="submit" className="loginbtn">
                       Sign in
                    </button>
                </div>
            </form>
                
       </div>

        
   
       </>
    );
}