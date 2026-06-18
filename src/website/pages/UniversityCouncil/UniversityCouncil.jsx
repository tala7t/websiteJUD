import { useTranslation } from 'react-i18next';
import Banner from '../../components/Banner/Banner';
import './UniversityCouncil.css';
import image1 from '../../../assets/website/UniversityCouncil/President of Al Jazeera Private University.png';
import image2 from '../../../assets/website/UniversityCouncil/Dean of the College of Engineering.jpg';
import image3 from '../../../assets/website/UniversityCouncil/Head of the Information Engineering Department.jpg';
import image4 from '../../../assets/website/UniversityCouncil/University Secretary.jpg';
import image5 from '../../../assets/website/UniversityCouncil/Head of the Department of Architecture.jpg';
import image6 from '../../../assets/website/UniversityCouncil/Head of the Civil Engineering Department.jpeg';
import image7 from '../../../assets/website/UniversityCouncil/Dean of the Faculty of Pharmacy.png';
import image8 from '../../../assets/website/UniversityCouncil/Dean of the College of Business Administration.jpg';
import { TbFileCvFilled } from "react-icons/tb";
import { Link } from 'react-router-dom';
import TransitionPage from '../../components/Transition/TransitionPage';
import { Helmet } from 'react-helmet-async';

const UniversityCouncil = () => {
    const { t, i18n } = useTranslation();

    const cartdataUniversity = [
        { name: t("council_name_1"), title: t("council_title_1"), image: image1, cv: 'https://jude.edu.sy/storage/teamworkmembers/June2025/8c0cA7lOfPd1SMJpkM7E.pdf' },
        { name: t("council_name_2"), title: t("council_title_2"), image: image2, cv: 'https://jude.edu.sy/storage/teamworkmembers/February2023/hWmpDAPvvIz886tWo6hj.pdf' },
        { name: t("council_name_3"), title: t("council_title_3"), image: image3, cv: 'https://jude.edu.sy/storage/teamworkmembers/July2024/JjOu5dw5kyrnpwJiLvYJ.pdf' },
        { name: t("council_name_4"), title: t("council_title_4"), image: image4 },
        { name: t("council_name_5"), title: t("council_title_5"), image: image5, cv: 'https://jude.edu.sy/storage/teamworkmembers/May2025/GJXWz8bHzIqqP6vOaZcY.pdf' },
        { name: t("council_name_6"), title: t("council_title_6"), image: image6 },
        { name: t("council_name_7"), title: t("council_title_7"), image: image7, cv: 'https://jude.edu.sy/storage/teamworkmembers/May2025/GJXWz8bHzIqqP6vOaZcY.pdf' },
        { name: t("council_name_8"), title: t("council_title_8"), image: image8, cv: 'https://jude.edu.sy/storage/teamworkmembers/June2025/oagGPUuJaHTBPNO0Ynwa.pdf' }
    ];

    const lang = i18n.language === 'ar' ? 'ar' : 'en';
    const siteName = t("site_name");
    const pageTitle = `${t("university_council_title") || "University Council"} | ${siteName}`;
    const pageDesc = t("university_council_description") || "Meet the leadership behind our institution, including the university president, deans of colleges, and department heads.";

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

            <Banner title={t("university_council_title")} />
            <TransitionPage>
                <div className='council'>
                    <div className='council-content'>
                        {cartdataUniversity.map((item, index) => (
                            <div className='data-council' key={index}>
                                <img src={item.image} alt={item.name || 'Council Member'} />
                                <div className='title-council'>
                                    <h2>{item.name}</h2>
                                    <p>{item.title}</p>
                                    {item.cv && (
                                        <Link to={item.cv} target="_blank" rel="noopener noreferrer">
                                            <TbFileCvFilled className='council-icon' />
                                        </Link>
                                    )}
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </TransitionPage>
        </>
    );
};

export default UniversityCouncil;