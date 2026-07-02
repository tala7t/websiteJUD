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
 const [applyForm,setApply]=useState(false);
const [selectedProgram, setSelectedProgram] = useState(null);
const [search, setSearch] = useState('');
const [selectedDepartment, setSelectedDepartment] = useState('');

const [language,setLanguage]= useState(() => {
        const savedLanguage = localStorage.getItem('application-language');
        return savedLanguage || 'en';  });
        useEffect(() => {
        localStorage.setItem('application-language', language);
    }, [language]);
    
  const [selectedStaff, setSelectedStaff] = useState(null);
  const [selectedResearch, setSelectedResearch] = useState(null);
    const [adsOpen, setAdsOpen] = useState(false);

        return(
    <Data.Provider value={{selectedProgram, setSelectedProgram,menu,setMenu,applyForm,setApply, language, setLanguage,selectedJob, setSelectedJob,formData, setFormData, loading, setLoading,
        search, setSearch, selectedDepartment, setSelectedDepartment ,selectedResearch, setSelectedResearch
    ,selectedStaff, setSelectedStaff,adsOpen, setAdsOpen}}>
        {children}
    </Data.Provider>
)
}
// eslint-disable-next-line react-refresh/only-export-components
export const useData=()=>{
    return useContext(Data)
}