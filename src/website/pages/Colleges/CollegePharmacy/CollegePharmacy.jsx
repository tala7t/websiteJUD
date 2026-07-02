import Banner from '../../../components/Banner/Banner'
import './CollegePharmacy.css';
import image1 from '../../../../assets/website/Colleges/pharmacy1.jpg'
import image2 from '../../../../assets/website/Colleges/pharmacy2.jpg'
import image3 from '.././../../../assets/website/Colleges/pharmacy3.jpg'
import { useAPI } from '../../../context/API';
import { useNavigate, useParams } from 'react-router-dom'
import DoctorsMembers from '../DoctorsMembers/DoctorsMembers';
import TransitionWhileInterview from '../../../components/Transition/TransitionWhileInterview';
import { useTranslation } from "react-i18next";
import { Helmet } from 'react-helmet-async';

const CollegePharmacy = () => {
    const navigate = useNavigate();
    const { id } = useParams();
    const { data } = useAPI();
    const { t, i18n } = useTranslation();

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
    const collegeName = lang === "ar" ? college.name_ar : college.name_en;
    const siteName = t("site_name");
    const pageTitle = `${collegeName} | ${siteName}`;
    const pageDesc = college.description || t("college_description");

    const InfoImage = [image1, image2, image3];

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

            <Banner title={collegeName} />
            <section className='collegePharmacy-page'>
                <TransitionWhileInterview dir='x' num={-100}>
                    <h1>
                        {t("department_of")}{" "}{collegeName}{" "}{t("at_university")}
                    </h1>
                    <div className='college-descrition'>
                        <h2>{t("college_description")}</h2>
                        <p className='collegePharmacy-title'>{college.description}</p>
                    </div>
                </TransitionWhileInterview>

                <div className='pharmacy-girde'>
                    {InfoImage.map((item, index) => (
                        <img key={index} src={item} alt={`${collegeName} ${index + 1}`} />
                    ))}
                </div>

                <DoctorsMembers staff={staff} />
      <div className='view-all-staff-container' style={{ textAlign: 'center', margin: '20px 0' }}>
    <button 
        className='dean-btnArch' 
        onClick={() => navigate('/academics/staff', { state: { departmentIds: collegeDepartments.map(dep => String(dep.id)) } })}
    >
        {t("view_all")}
    </button>
</div>
                <TransitionWhileInterview dir='x' num={-100}>
                    <div className='dean-heroPharmacy'>
                        <div className="pharmacy-dean">
                            <h1>{t("dean")}</h1>
                            <button onClick={() => navigate('/dean/pharmacy/')} className='pharmacyDean-btn'>
                                {t("message_from_dean")}
                            </button>
                        </div>
                    </div>
                </TransitionWhileInterview>

                <div className='pharmacy-goals'>
                    <h2>{t("college_objectives")}</h2>
                    <ul className='goals-list'>
                        <li>{t("pharmacy_goal_1")}</li>
                        <li>{t("pharmacy_goal_2")}</li>
                        <li>{t("pharmacy_goal_3")}</li>
                        <li>{t("pharmacy_goal_4")}</li>
                    </ul>
                </div>
                <div className='pharmacy-btn'>
                    <button onClick={() => navigate('/academics/colleges')} className='return'>{t("back")}</button>
                </div>
            </section>
        </>
    );
}

export default CollegePharmacy;