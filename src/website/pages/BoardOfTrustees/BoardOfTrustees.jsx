import { useTranslation } from 'react-i18next';
import Banner from '../../components/Banner/Banner';
import './BoardOfTrustees.css';

import image1 from '../../../assets/website/BoardOfTrustees/image1.jpg';
import image2 from '../../../assets/website/BoardOfTrustees/image2.png';
import image3 from '../../../assets/website/BoardOfTrustees/image3.jpg';
import image4 from '../../../assets/website/BoardOfTrustees/image4.jpg';
import image5 from '../../../assets/website/BoardOfTrustees/image5.jpg';

import { TbFileCvFilled } from "react-icons/tb";
import { Link } from 'react-router-dom';
import TransitionPage from '../../components/Transition/TransitionPage';
import { Helmet } from 'react-helmet-async';

const BoardOfTrustees = () => {
    const { t, i18n } = useTranslation();

    const cartdataBoardOfTrustees = [
        { 
            name: t("trustee_name_1"), 
            title: t("trustee_title_1"), 
            image: image1,
            cv: 'https://jude.edu.sy/storage/teamworkmembers/November2023/6uhagkcggOce3BWWFiet.pdf'
        },
        { 
            name: t("trustee_name_2"), 
            title: t("trustee_title_2"), 
            image: image2,
            cv: 'https://jude.edu.sy/storage/teamworkmembers/February2024/KXA7RMM3j3Y0s0vaKPmD.pdf'
        },
        { 
            name: t("trustee_name_3"), 
            title: t("trustee_title_3"), 
            image: image3,
            cv: 'https://jude.edu.sy/storage/teamworkmembers/July2024/4VD5X5EX6OpFqVx0aSgk.pdf'
        },
        { 
            name: t("trustee_name_4"), 
            title: t("trustee_title_4"), 
            image: image4,
            cv: 'https://jude.edu.sy/storage/teamworkmembers/June2025/ei8KA1ATWgBzmAh27IWc.pdf'
        },
        { 
            name: t("trustee_name_5"), 
            title: t("trustee_title_5"), 
            image: image5, 
            cv: 'https://jude.edu.sy/storage/teamworkmembers/June2025/69dSRkgka1ob7nVUrQWE.pdf' 
        }
    ];

    const lang = i18n.language === 'ar' ? 'ar' : 'en';
    const siteName = t("site_name");
    const pageTitle = `${t("board_trustees_title")} | ${siteName}`;
    const pageDesc = t("board_trustees_page_desc");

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

            <Banner title={t("board_trustees_title")} />
            
            <TransitionPage>
                <div className='boardoftrustees'>
                    <div className='boardoftrustees-content'>
                        {cartdataBoardOfTrustees.map((item, index) => (
                            <div className='data-boardoftrustees' key={index}>
                                <img src={item.image} alt={item.name} />
                                <div className='title-boardoftrustees'>
                                    <h2>{item.name}</h2>
                                    <p>{item.title}</p>
                                    
                                    {item.cv && (
                                        <Link to={item.cv} target="_blank" rel="noopener noreferrer">
                                            <TbFileCvFilled className='boardoftrustees-icon' />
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

export default BoardOfTrustees;