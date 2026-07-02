import Banner from '../../../components/Banner/Banner'
import './CollegeArchitecturalEngineering.css';
import image1 from '../../../../assets/website/Colleges/Arch1.jpg'
import image2 from '../../../../assets/website/Colleges/Arch2.jpg'
import image3 from '../../../../assets/website/Colleges/Arch3.jpg'
import { useParams } from 'react-router-dom';
import { useAPI } from '../../../context/API';
import { useNavigate } from 'react-router-dom';
import DoctorsMembers from '../DoctorsMembers/DoctorsMembers';
import TransitionWhileInterview from '../../../components/Transition/TransitionWhileInterview';
import { useTranslation } from "react-i18next";
import { Helmet } from 'react-helmet-async';

const CollegeArchitecturalEngineering = () => {
    const { data } = useAPI();
    const { id } = useParams(); 
    const navigate = useNavigate();
    const { t, i18n } = useTranslation();

    const college = data?.colleges?.find((col) => String(col.id) === String(id));

    const collegeDepartments = data?.departments?.filter(
        (dep) => String(dep.college) === String(college?.id)
    ) || [];

    const staff = data?.staff?.filter((st) => 
        collegeDepartments.some((dep) => String(st.department) === String(dep.id))
    ) || [];
    console.log(staff)
    if (!college) {
        return (
            <div style={{ padding: "100px 20px", textAlign: "center", fontSize: "18px" }}>
                {t("loading_college_data")}
            </div>
        );
    }

    const lang = i18n.language === 'ar' ? 'ar' : 'en';
    const collegeName = lang === "ar" ? (college.name_ar || college.name_en) : college.name_en;
    const siteName = t("site_name");
    const pageTitle = `${collegeName} | ${siteName}`;
    const pageDesc = college.description || t("college_description");

    const CivilImage = [image1, image2, image3];
    
    return (
        <>
            <Helmet>
                <title>{pageTitle}</title>
                <meta name="description" content={pageDesc} />
                <html lang={lang} dir={lang === 'ar' ? 'rtl' : 'ltr'} />
                
                <meta property="og:title" content={pageTitle} />
                <meta property="og:description" content={pageDesc} />
                <meta property="og:image" content={image1} />
                <meta property="og:type" content="website" />
            </Helmet>

            <Banner title={collegeName}/>
            <div className='collegeArch-page'>
                <TransitionWhileInterview dir='x' num={-100}>
                    <h1> 
                        {t("department_of")}{" "}{collegeName}{" "}{t("at_university")}
                    </h1>
                    <div className='college-descrition'>
                        <h2>{t("college_description")}</h2>
                        <p className='collegeArch-title'>{college.description}</p>
                    </div>
                </TransitionWhileInterview>
                
                <div className='arch-girde'>
                    {CivilImage.map((item, index) => (
                        <img key={index} src={item} alt={`${collegeName} ${index + 1}`}/>
                    ))}
                </div>

                <DoctorsMembers staff={staff}/>
                      <div className='view-all-staff-container' style={{ textAlign: 'center', margin: '20px 0' }}>
    <button 
        className='dean-btnArch' 
        onClick={() => navigate('/academics/staff', { state: { departmentIds: collegeDepartments.map(dep => String(dep.id)) } })}
    >
        {t("view_all")}
    </button>
</div>

                <TransitionWhileInterview dir='x' num={-100}>
                    <div className="dean-heroArch">
                        <div className="Arch-dean">
                            <h1>{t("dean")}</h1>
                            <button onClick={() => navigate(`/dean/architecture`)} className='dean-btnArch'>
                                {t("message_from_dean")}
                            </button>
                        </div>
                    </div>
                </TransitionWhileInterview>

                <div className='arch-goals'>
                    <h2>{t("college_objectives")}</h2>
                    <ul className='goals-list'>
                        <li>{t("architecture_goal_1")}</li>
                        <li>{t("architecture_goal_2")}</li>
                        <li>{t("architecture_goal_3")}</li>
                        <li>{t("architecture_goal_4")}</li>
                    </ul>
                </div>
                
                <div className='arch-btn'>
                    <button onClick={() => navigate('/academics/colleges')} className='return'>{t("back")}</button>
                </div>
            </div>
        </>
    );
}

export default CollegeArchitecturalEngineering;