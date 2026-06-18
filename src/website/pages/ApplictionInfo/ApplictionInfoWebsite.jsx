import Banner from '../../components/Banner/Banner'; 
import { useAPI } from '../../context/API';
import { useEffect } from 'react'; 
import './ApplicationInfoWebsite.css';
import TransitionPage from '../../components/Transition/TransitionPage';
import { useTranslation } from "react-i18next";
import { Helmet } from 'react-helmet-async';

const ApplicationInfoWebsite = () => {
    const { data, fetchAdmission } = useAPI();
    const { t, i18n } = useTranslation();
   

    useEffect(() => {
        fetchAdmission();
    }, []);

    const lang = i18n.language === 'ar' ? 'ar' : 'en';
    const siteName = t("site_name");
    const pageTitle = `${t("admission_info_title")} | ${siteName}`;
    const pageDesc = t("admission_page_desc");

    return (
        <>
            <Helmet>
                <title>{pageTitle}</title>
                <meta name="description" content={pageDesc} />
                <html lang={lang} dir={lang === 'ar' ? 'rtl' : 'ltr'} />
                <meta property="og:title" content={pageTitle} />
                <meta property="og:description" content={pageDesc} />
                <meta property="og:type" content="website" />
            </Helmet>

            <Banner title={t("admission_info_title")} />
            <TransitionPage>
                <div className='applicationInfo-page relative'>
                    <h1>{t("start_journey")}</h1>
                    <div className='applicationInfo-gride'>
                        {data?.admissions?.map((item, index) => (
                            <div className='applicationInfo-card' key={item.id || index}>
                                <h2 className='applicationInfo-name'>
                                    {item?.program_details?.[`name_${lang}`] || item?.program_details?.name_en || "No Name Available"}
                                </h2>
                                
                                <p className="applicationInfo-fee">{t("tuition_fee")}:{" "}
                                    <span className='applicationInfo-value'>${item.tuition_fee}</span>
                                </p>
                                
                                <div className='applicationInfo-content'>
                                    <h3 className='applicationInfo-title'>{t("requirements")}:</h3>
                                    <ul className='applicationInfo-list'>
                                        {item?.requirements?.split('\n').map((req, i) => (
                                            <li key={i}>{req}</li>
                                        ))}
                                    </ul>
                                </div>
                                
                                <div className='applicationInfo-content'>
                                    <h3 className='applicationInfo-title'>{t("procedure")}:</h3>
                                    <ol className='applicationInfo-decimal'>
                                        {item?.procedure?.split('\n').map((proc, i) => (
                                            <li key={i}>{proc}</li>
                                        ))}
                                    </ol>
                                </div>
                                
                                <div className='applicationInfo-content'>
                                    <h3 className='applicationInfo-title'>{t("academic_calendar")}:</h3>
                                    <span>{item?.acadimec_calender || item?.academic_calendar || "N/A"}</span>
                                </div>
                                
                                
                            </div>
                        ))}
                    </div>
                </div>
            </TransitionPage>

    
        </>
    );
}

export default ApplicationInfoWebsite;