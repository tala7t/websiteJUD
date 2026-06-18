import { useEffect } from 'react';
import { useTranslation } from 'react-i18next'; // استيراد hook الترجمة
import { Helmet } from 'react-helmet-async'; // 1. استيراد Helmet لدعم SEO
import Banner from '../../components/Banner/Banner'; 
import image1 from '../../../assets/website/AboutUniversity/about1.jpg'; 
import image2 from '../../../assets/website/AboutUniversity/about2.jpg'; 
import immage3 from '../../../assets/website/AboutUniversity/imageVision.jpg'; 
import './AboutUniversity.css';
import { useAPI } from '../../context/API';
import TransitionPage from '../../components/Transition/TransitionPage';

const AboutUniversity = () => { 
    const { data, fetchPage } = useAPI();
    const { t, i18n } = useTranslation();  
    useEffect(() => {
        fetchPage();
    }, [fetchPage]);

    const lang = i18n.language === 'ar' ? 'ar' : 'en';

    // البحث عن الصفحة (توفير قيمة افتراضية فارغة لتجنب الخطأ)
    const page = data?.pages?.find((p) => p.page_type === 'about') || {};

    const pageTitle = page[`title_${lang}`] || t('about_university_title');
    
    const pageDescription = page[`content_${lang}`] 
        ? page[`content_${lang}`].substring(0, 160) + '...' 
        : t('about_university_title'); 

    return ( 
        <> 
            <Helmet>
                <title>{`${pageTitle} | ${lang === 'ar' ? 'جامعة الجزيرة الخاصة' : 'Aljazera Private University'}`}</title>
                
                <meta name="description" content={pageDescription} />
                
                <html lang={lang} dir={lang === 'ar' ? 'rtl' : 'ltr'} />

                <meta property="og:title" content={pageTitle} />
                <meta property="og:description" content={pageDescription} />
                <meta property="og:image" content={image1} /> 
                <meta property="og:type" content="website" />
            </Helmet>

            <Banner title={t('about_university_title')} /> 
            
            <TransitionPage>
                <div className='university-about'>
                    <h2>{page[`title_${lang}`]}</h2>
                    
                    <div className='images'> 
                        <img src={image1} alt="About 1" />
                        <img src={image2} alt="About 2" /> 
                        <img src={immage3} alt="Vision" /> 
                    </div> 
                    
                    <section className='about-info'> 
                        <p>{page[`content_${lang}`]}</p>
                    </section>
                </div> 
            </TransitionPage>
        </> 
    ); 
}; 

export default AboutUniversity;