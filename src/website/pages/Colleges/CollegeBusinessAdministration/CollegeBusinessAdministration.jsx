import Banner from '../../../components/Banner/Banner'
import './CollegeBusinessAdministration.css';
import image1 from '../../../../assets/website/Colleges/business1.jpg'
import image2 from '../../../../assets/website/Colleges/business2.jpg'
import image3 from '../../../../assets/website/Colleges/business3.jpg'
import { useAPI } from '../../../context/API';
import { useNavigate, useParams } from 'react-router-dom';
import DoctorsMembers from '../DoctorsMembers/DoctorsMembers';
import TransitionWhileInterview from '../../../components/Transition/TransitionWhileInterview';
import { useTranslation } from "react-i18next";
import { Helmet } from 'react-helmet-async';

const CollegeBusinessAdministration = () => {
    const navigate = useNavigate();
    const { data } = useAPI();
    const { t, i18n } = useTranslation();
    const { id } = useParams(); 
    const isRtl = i18n.dir() === 'rtl';

    const college = data?.colleges?.find((col) => String(col.id) === String(id));

    const collegeDepartments = data?.departments?.filter(
        (dep) => String(dep.college) === String(college?.id)
    ) || [];

    const staff = data?.staff?.filter((st) => 
        collegeDepartments.some((dep) => String(st.department) === String(dep.id))
    ) || [];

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
            
            <main className='collegeBus-page'>
                
                <TransitionWhileInterview dir='x' num={isRtl ? 100 : -100}>
                    <div className="collegeBus-header">
                        <h1> 
                            {t("department_of")}{" "}{collegeName}{" "}{t("at_university")}
                        </h1>
                        <div className='college-descrition'>
                            <h2>{t("college_description")}</h2>
                            <p className='collegeBus-title'>{college.description}</p>
                        </div>
                    </div>
                </TransitionWhileInterview>

                <div className='bus-girde'>
                    {CivilImage.map((item, index) => (
                        <img 
                            key={index} 
                            src={item} 
                            alt={`${collegeName} - ${t("gallery_image")} ${index + 1}`}
                            loading="lazy" 
                        />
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
                <div className="dean-heroBuss">
                    <TransitionWhileInterview dir='x' num={isRtl ? 100 : -100}>
                        <div className="buss-dean">
                            <h1>{t("dean")}</h1>
                            <button onClick={() => navigate('/dean/business')} className='buss-btn'>
                                {t("message_from_dean")}
                            </button>
                        </div>
                    </TransitionWhileInterview>
                </div>

                <section className='bus-goals' aria-labelledby="goals-heading">
                    <h2 id="goals-heading">{t("college_objectives")}</h2>
                    <ul className='goals-list'>
                        <li>{t("business_goal_1")}</li>
                        <li>{t("business_goal_2")}</li>
                        <li>{t("business_goal_3")}</li>
                        <li>{t("business_goal_4")}</li>
                    </ul>
                </section>

                <div className='bus-btn-wrapper mt-8 text-center'>
                    <button onClick={() => navigate('/academics/colleges')} className='return'>
                        {t("back")}
                    </button>
                </div>
            </main>
        </>
    );
}

export default CollegeBusinessAdministration;