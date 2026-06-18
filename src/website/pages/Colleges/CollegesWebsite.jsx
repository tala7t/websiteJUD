import Banner from '../../components/Banner/Banner';
import './CollegesWebsite.css';
import { FaComputer } from "react-icons/fa6";
import { TbMedicineSyrup } from "react-icons/tb";
import { MdArchitecture } from "react-icons/md";
import { MdBusinessCenter } from "react-icons/md";
import { useAPI } from '../../context/API';
import { MdEngineering } from "react-icons/md";
import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import TransitionPage from '../../components/Transition/TransitionPage';
import { useTranslation } from "react-i18next";
import { Helmet } from 'react-helmet-async';

const CollegesWebsite = () => {
    const { fetchColleges, data } = useAPI();
    const { t, i18n } = useTranslation();

    const categoriesData = [
        { icon: <TbMedicineSyrup />, path: '/academics/colleges/pharmacy', keyName: 'pharmacy' },
        { icon: <MdBusinessCenter />, path: '/academics/colleges/business', keyName: 'Business management' },
        { icon: <MdArchitecture />, path: '/academics/colleges/architectural', keyName: 'Architectural Engineering' },
        { icon: <MdEngineering />, path: '/academics/colleges/civil', keyName: 'Civil Engineering' },
        { icon: <FaComputer />, path: '/academics/colleges/information', keyName: 'Information Engineering' },
    ];

    const lang = i18n.language === 'ar' ? 'ar' : 'en';

    const college = categoriesData.map((cat) => {
        const collegeAPI = data?.colleges?.find(
            (col) => col.name_en.toLowerCase() === cat.keyName.toLowerCase()
        );

        return {
            ...cat,
            id: collegeAPI ? collegeAPI.id : null,
            name: collegeAPI ? (collegeAPI[`name_${lang}`] || collegeAPI.name_en) : t('college')
        };
    });

    useEffect(() => {
        fetchColleges();
    }, [fetchColleges]);

    const siteName = t("site_name");
    const pageTitle = `${t("colleges")} | ${siteName}`;
    const pageDesc = t("colleges_intro");

    return (
        <TransitionPage>
            <Helmet>
                <title>{pageTitle}</title>
                <meta name="description" content={pageDesc} />
                <html lang={lang} dir={lang === 'ar' ? 'rtl' : 'ltr'} />
                
                <meta property="og:title" content={pageTitle} />
                <meta property="og:description" content={pageDesc} />
                <meta property="og:type" content="website" />
            </Helmet>

            <Banner title={t("colleges")} />
            <div className='college'>
                <div className='college-header'>
                    <h2>{t("colleges")}</h2>
                    <p className='college-into'>{t("colleges_intro")}</p>
                </div>
                <div className='college-gride'>
                    {college.map((item, index) => {
                        return (
                            <Link key={index} to={`/academics/colleges/${item.id}`} style={{ textDecoration: 'none', color: 'inherit' }}>
                                <div className='college-card'>
                                    <div className='college-icon'>
                                        {item.icon}
                                    </div>
                                    <h3>{item.name}</h3>
                                </div>
                            </Link>
                        );
                    })}
                </div>
            </div>
        </TransitionPage>
    );
}

export default CollegesWebsite;