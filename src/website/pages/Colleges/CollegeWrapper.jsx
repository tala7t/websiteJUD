import { useEffect } from 'react';
import { useParams } from 'react-router-dom';
import { useAPI } from '../../context/API';
import CollegePharmacy from './CollegePharmacy/CollegePharmacy';
import CollegeInformationEngineering from './CollegeInformationEngineering/CollegeInformatinEngineering';
import CollegeCivilEngineering from './CollegeCivilEngineering/CollegeCivilEngineering';
import CollegeArchitecturalEngineering from './CollegeArchitecturalEngineering/CollegeArchitecturalEngineering';
import CollegeBusinessAdministration from './CollegeBusinessAdministration/CollegeBusinessAdministration';
import { Helmet } from 'react-helmet-async';
import { useTranslation } from 'react-i18next';

const CollegeWrapper = () => {
    const { id } = useParams();
    const { fetchColleges, data, fetchDepartment, fetchStaff } = useAPI();
    const { t, i18n } = useTranslation();

    useEffect(() => {
        const getData = async () => {
            try {
                await fetchColleges();
                await fetchDepartment();
                await fetchStaff();
            } catch (error) {
                console.error("Error fetching university data:", error);
            }
        };
            
        getData();
    }, [fetchColleges, fetchDepartment, fetchStaff]);

    const lang = i18n.language === 'ar' ? 'ar' : 'en';
    const currentCollege = data?.colleges?.find((col) => String(col.id) === String(id));

    if (!data?.colleges || data.colleges.length === 0) {
        return (
            <div style={{ padding: "50px", textAlign: "center", fontSize: "18px" }}>
                {t("loading_college_database") || "Loading college database..."}
            </div>
        );
    }

    if (!currentCollege) {
        return (
            <div style={{ padding: "50px", textAlign: "center", color: "red", fontSize: "18px" }}>
                {t("college_not_found") || "College Not Found"} (ID: {id})
            </div>
        );
    }

    const collegeTitle = currentCollege[`name_${lang}`] || currentCollege.name_en;
    const siteName = t("site_name");
    const pageTitle = `${collegeTitle} | ${siteName}`;
    const pageDesc = currentCollege[`description_${lang}`] || currentCollege[`content_${lang}`] || `${t("welcome_to")} ${collegeTitle}`;

    const renderCollegeComponent = () => {
        switch (currentCollege.name_en.toLowerCase()) {
            case 'pharmacy':
                return <CollegePharmacy />;
            
            case 'business management':
            case 'business administration': 
                return <CollegeBusinessAdministration />;
            
            case 'architectural engineering':
                return <CollegeArchitecturalEngineering />;
            
            case 'civil engineering':
                return <CollegeCivilEngineering />;
            
            case 'information engineering':
                return <CollegeInformationEngineering />;
            
            default:
                return (
                    <div style={{ padding: "50px", textAlign: "center", fontSize: "18px" }}>
                        Component not mapped for: {currentCollege.name_en}
                    </div>
                );
        }
    };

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
            {renderCollegeComponent()}
        </>
    );
};

export default CollegeWrapper;