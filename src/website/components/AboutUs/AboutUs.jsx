import './AboutUs.css';
import image from '../../../assets/website/AboutUniversity/about1.jpg';
import { useNavigate } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { Helmet } from 'react-helmet-async';
import { useAPI } from '../../context/API';
const AboutUs = () => {
    const navigate = useNavigate();
    const { t, i18n } = useTranslation();
const {data}=useAPI()
const page=data.pages.find((item)=>item.slug === 'About-US')
    const lang = i18n.language === 'ar' ? 'ar' : 'en';
    const siteName = t("site_name");
    const pageTitle = `${page.title_ar|| "About Us"} | ${siteName}`;
    const pageDesc =page.content_ar.split('.')  || "Learn more about our university, our historical background, campus growth, academic focus, and institutional core values.";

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

            <div className='about-us'>
                <h1>{t('about_us')}</h1>
                <div className='about-container'>
                    <div className='section-left'>
                        <h3>{t('university_name')}</h3>
                        <p className='aboutUs-text'>
                            {t('about_us_description')}
                        </p>
                        <button className='aboutUs-btn' onClick={() => navigate('university/about')}>
                            {t('read_more')}
                        </button>
                    </div>
                    <div className='section-right'>
                        <img src={image} alt={t('university_name') || "About Us"} className='aboutUs-img'/>
                    </div>
                </div>
            </div>
        </>
    )
}

export default AboutUs;