import './App.css'
import { Routes, Route} from 'react-router-dom'

import { Toaster } from 'react-hot-toast'
import Home from './website/pages/Home/Home'
import WebsiteLayout from './website/components/WebsiteLayout/WebsiteLayout'
import Vision from './website/pages/Vision/Vision'
import UniversityCouncil from './website/pages/UniversityCouncil/UniversityCouncil'
import BoardOfTrustees from './website/pages/BoardOfTrustees/BoardOfTrustees'
import ServicesWebsite from './website/pages/Services/ServicesWebsite'
import AboutUniversity from './website/pages/AboutUniversity/AboutUniversity'
import LibraryWebsite from './website/pages/Library/LibraryWebsite'
import EventsWebsite from './website/pages/Events/EventsWebsite'
import AdvertisementsWebsite from './website/pages/Advertisements/AdvertisementsWebsite'
import StaffWebsite from './website/pages/StaffWebsite/StaffWebsite'
import ProgramWebsite from './website/pages/Program/ProgramWebsite'
import JobPostingWebsite from './website/pages/JobPosting/JobPostingWebsite'
import CollegesWebsite from './website/pages/Colleges/CollegesWebsite'
import StudentWebsite from './website/pages/Students/StudentWebsite'
import StudentGuide from './website/pages/Students/StudentGuide/StudentGuide'
import StudentServices from './website/pages/Students/StudentServices/StudentServices'
import ExamInstructions from './website/pages/Students/ExamInstructions/ExamInstructions'
import DepartmentWebsite from './website/pages/Departments/DepartmentWebsite'
import MessageDean from './website/pages/Colleges/MessageDean/MessageDean'
import ArticlesDetails from './website/components/ArticlesDetails/ArticlesDetails'
import EventDeatils from './website/components/EventDetails/EventDetails'
import ScrollToTop from './website/components/ScrollTop/Scroll'
import CollegeWrapper from './website/pages/Colleges/CollegeWrapper'
import Articles from './website/pages/Articles/Articles'
import { useEffect } from 'react';
import { useTranslation } from 'react-i18next'
import UniversityChatbot from './website/components/UniversityChatbot/UniversityChatbot';
import PrivacyPolicy from './website/pages/HelpCenter/PrivacyPolicy';
import FAQs from './website/pages/HelpCenter/FAQs';
import Support from './website/pages/HelpCenter/Support';
import Application from './website/pages/ApplictionInfo/Application';
import Policies from './website/pages/HelpCenter/Policies'
import Documentation from './website/pages/HelpCenter/Documentation'
function App() {
      const { i18n } = useTranslation();

useEffect(() => {
    // تحديد الاتجاه بناءً على اللغة الحالية
    const currentDir = i18n.language === "ar" ? "rtl" : "ltr";
    
    // تطبيق الاتجاه واللغة على وسم الـ html الرئيسي للمتصفح
    document.documentElement.dir = currentDir;
    document.documentElement.lang = i18n.language;
  }, [i18n.language]);
  
    return (
      <div className='main'>
            <ScrollToTop/>
            <Toaster position="bottom-right" />
            <Routes>
                <Route path='/' element={<WebsiteLayout/>}>
                    <Route index element={<Home/>}/>

                    <Route path='university/about' element={<AboutUniversity/>}/>
                    <Route path='university/vision' element={<Vision/>}/>
                    <Route path='university/council' element={<UniversityCouncil/>}/>
                    <Route path='university/trustees' element={<BoardOfTrustees/>}/>
                    <Route path='/services/services' element={<ServicesWebsite/>}/>
                    <Route path='/services/library' element={<LibraryWebsite/>}/>

                    <Route path='/news/advertisements' element={<AdvertisementsWebsite/>}/>
                    <Route path='/news/articles/:id' element={<ArticlesDetails/>}/>
                    <Route path='/news/articles' element={<Articles/>}/>

                    <Route path='/news/events' element={<EventsWebsite/>}/>
                    <Route path='/news/events/:id' element={<EventDeatils/>}/>

                    <Route path='/academics/colleges' element={<CollegesWebsite/>}/>
        
                    <Route path='/academics/colleges/:id' element={<CollegeWrapper/>}/>
                    <Route path='/dean/:id' element={<MessageDean/>}/>
                    <Route path='/academics/departments' element={<DepartmentWebsite/>}/>
                    <Route path='/academics/programs' element={<ProgramWebsite/>}/>
                    <Route path='/academics/staff' element={<StaffWebsite/>}/>
                    <Route path='/careers/job-posting' element={<JobPostingWebsite/>}/>
                    <Route path='/admission/students' element={<StudentWebsite/>}/>
                    <Route path='/student-guide' element={<StudentGuide/>}/>
                    <Route path='/student-services' element={<StudentServices/>}/>
                    <Route path='/exam-instructions' element={<ExamInstructions/>}/>
                    <Route path='/application' element={<Application/>}/>

                    <Route path='/privacy' element={<PrivacyPolicy/>}/>
                    <Route path='/faqs' element={<FAQs/>}/>
                    <Route path='/policy' element={<Policies/>}/>
                    <Route path='/support' element={<Support/>}/>
                    <Route path='/documentation' element={<Documentation/>}/>
                </Route>
            </Routes>
            <UniversityChatbot/>
        </div>
    )
}
export default App;