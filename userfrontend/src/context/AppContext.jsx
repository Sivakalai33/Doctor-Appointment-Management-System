import { createContext,useState } from "react";


export const AppContext = createContext();

export function AppProvider ({children}){
    const [message,setMessage] = useState("")
    const [history,setHistory] = useState([])
    const [messageType, setMessageType] = useState("");

    const [editDoctorAvailable, setEditDoctorAvailable] = useState(null);
    const [editDoctor, setEditDoctor] = useState(null);
    const [editPatient, setEditPatient] = useState(null);
    const [onePatientAppoinment, setOnePatientAppoinment] = useState(null);
    const [docSearchList,setDocSearchList]=useState(null); 
    const [doctorAppoinment,SetDoctorAppoinment] = useState(null);
    

    const addHistory = (entry) =>{
        setHistory ( (prev)=>[entry, ...prev])
    };

    return (

    
        <AppContext.Provider value={{message,setMessage,messageType,setMessageType,
        history,addHistory,editPatient,setEditPatient,onePatientAppoinment,setOnePatientAppoinment,
        docSearchList,setDocSearchList,editDoctorAvailable,setEditDoctorAvailable,editDoctor,setEditDoctor}} >
        {children}
        </AppContext.Provider>
    );

}

