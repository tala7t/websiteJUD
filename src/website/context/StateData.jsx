import { createContext, useContext,useState} from "react";
import { useEffect } from "react";
const Data=createContext();

export const DataProvider=({children})=>{
    const [menu,setMenu]=useState(false);
    const [selectedJob, setSelectedJob] = useState(false);
const [formData, setFormData] = useState({
    full_name: '',
    email: '',
    national_id: '',
    status: 'active' 
  });
  const [loading, setLoading] = useState(true);
const [language,setLanguage]= useState(() => {
        const savedLanguage = localStorage.getItem('application-language');
        return savedLanguage || 'en';  });
        useEffect(() => {
        localStorage.setItem('application-language', language);
    }, [language]);
        return(
    <Data.Provider value={{menu,setMenu, language, setLanguage,selectedJob, setSelectedJob,formData, setFormData, loading, setLoading}}>
        {children}
    </Data.Provider>
)
}
// eslint-disable-next-line react-refresh/only-export-components
export const useData=()=>{
    return useContext(Data)
}