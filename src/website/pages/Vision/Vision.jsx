import { useEffect } from 'react';
import { useTranslation } from 'react-i18next'; 
import image from '../../../assets/website/vision/imageVision.jpg';
import './vision.css';
import Banner from '../../components/Banner/Banner';
import { useAPI } from '../../context/API';
import TransitionPage from '../../components/Transition/TransitionPage';
import { Helmet } from 'react-helmet-async';

const Vision = () => {
    const { data, fetchPage } = useAPI();
    const { t, i18n } = useTranslation(); 
    
    useEffect(() => {
        fetchPage();
    }, [fetchPage]);

    const lang = i18n.language === 'ar' ? 'ar' : 'en';

    const page = data?.pages?.find((p) => p.page_type === 'vision') || {};

    const siteName = t("site_name");
    const pageTitle = `${t('vision_mission_title') || "Vision & Mission"} | ${siteName}`;
    const pageDesc = page[`title_${lang}`] || t("vision_description") || "Explore the strategic goals, educational values, and ultimate vision and mission statements of our university.";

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

            <Banner title={t('vision_mission_title')} />
            
            <TransitionPage>
                <div className="vision-container">
                    <div className="vision-content">
                        <div>
                            <h1>{t('vision_mission_title')}</h1>
                            
                            <p>{page[`title_${lang}`]}</p>
                        </div>
                        <div className='img'>
                            <img src={image} alt={t('vision_mission_title') || "Vision"} />
                        </div>
                    </div>

                    <div className='text'>
                        <p>{page[`content_${lang}`]}</p>
                    </div>
                </div>
            </TransitionPage>
        </>
    );
};

export default Vision;