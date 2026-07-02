import { useState, useRef } from 'react';
import './Application.css';
import FormApply from '../../components/FormApply/FormApply';
import { useData } from '../../context/StateData';
import { useAPI } from '../../context/API';
import { useEffect } from 'react';
import Banner from '../../components/Banner/Banner';
import { useTranslation } from 'react-i18next';
import { Helmet } from 'react-helmet-async';

export default function Application() {
  const { data, fetchAdmission } = useAPI();
  const { t, i18n } = useTranslation();

  const {
    applyForm,
    setApply,
    setSelectedProgram
  } = useData();

  useEffect(() => {
    fetchAdmission();
  }, []);

  const [selectedCollege, setSelectedCollege] = useState(null);
  const detailsRef = useRef(null);
  const lang = i18n.language === 'ar' ? 'ar' : 'en';

  const getFacultyIcon = (nameEn = '', nameAr = '') => {
    const name = `${nameEn.toLowerCase()} ${nameAr.toLowerCase()}`;
    
    if (name.includes('pharmacy') || name.includes('صيدلة') || name.includes('صيدله')) {
      return '💊';
    }
    if (name.includes('business') || name.includes('إدارة') || name.includes('ادارة')) {
      return '💼';
    }
    if (name.includes('civil') || name.includes('مدنية') || name.includes('مدنيه')) {
      return '🏗️';
    }
    if (name.includes('architecture') || name.includes('عمارة') || name.includes('عماره')) {
      return '🏛️';
    }
    if (name.includes('information') || name.includes('معلومات') || name.includes('معلومات')) {
      return '💻';
    }
    
  };

  const handleSelect = (college) => {
    setSelectedCollege(college);

    setTimeout(() => {
      detailsRef.current?.scrollIntoView({
        behavior: "smooth",
      });
    }, 100);
  };

  const handleApplyClick = () => {
    if (!selectedCollege?.program_details?.id) {
      alert(t("program_not_found"));
      return;
    }
    setSelectedProgram(selectedCollege.program_details.id);
    setApply(true);
  };

  return (
    <>
      <Helmet>
        <title>{t("admission_info_title")}</title>
        <meta name="description" content={t("academic_faculties_subtitle")} />
        <meta property="og:title" content={t("admission_info_title")} />
        <meta property="og:description" content={t("academic_faculties_subtitle")} />
        <meta property="og:type" content="website" />
                  <html lang={lang} dir={lang === 'ar' ? 'rtl' : 'ltr'} />
      </Helmet>

      <Banner title={t("admission_info_title")} />

      <div className="admission-page" dir={i18n.language === "ar" ? "rtl" : "ltr"}>
        <div className="max-w-7xl mx-auto">
          
          <div className="section-heading-box">
            <h2 className="section-heading-title">
              <span>🏛️</span> {t("academic_faculties")}
            </h2>
            <p className="section-heading-subtitle"> {t("academic_faculties_subtitle")}</p>
          </div>

          <div className="faculties-grid">
            {data?.admissions?.map((item) => {
              const nameEn = item?.program_details?.name_en || "";
              const nameAr = item?.program_details?.name_ar || "";
              const displayName = item?.program_details?.[`name_${lang}`] || nameEn || "No Name Available";
              
              const facultyIcon = getFacultyIcon(nameEn, nameAr);

              return (
                <div
                  key={item.id}
                  className={`faculty-card ${
                    selectedCollege?.id === item.id ? "faculty-card-active" : ""
                  }`}
                >
                  <div className="faculty-card-icon">{facultyIcon}</div>
                  
                  <h3 className="faculty-card-title">{displayName}</h3>
                  
                  <button
                    onClick={() => handleSelect(item)}
                    className={
                      selectedCollege?.id === item.id ? "btn-selected" : "btn-view-details"
                    }
                  >
                    {selectedCollege?.id === item.id ? t("selected"): t("view_details")}
                  </button>
                </div>
              );
            })}
          </div>

          {selectedCollege ? (
            <div ref={detailsRef} className="details-container animate-fade-in">
              
              <div className="details-header">
                <div className="details-header-title">
                  <span>📋</span>
                  <h2>{selectedCollege?.program_details?.[`name_${lang}`] || selectedCollege.title}</h2>
                </div>
                <button onClick={() => setSelectedCollege(null)} className="btn-close-details">
                  ✕ {t("close_details")}
                </button>
              </div>

              <div className="details-data-grid">
                
                <div>
                  <h4 className="details-section-title">
                    <span className="details-title-dot"></span>  {t("requirements")}
                  </h4>
                  <div className="requirements-list">
                    {selectedCollege.requirements}
                  </div>
                </div>

                <div className="border-l border-gray-100 pl-4">
                  <h4 className="details-section-title">
                    <span className="details-title-dot"></span>{t("application_procedure")}

                  </h4>
                  <div className="procedures-timeline">
                    {selectedCollege.procedure}
                  </div>
                </div>

                <div className="border-l border-gray-100 pl-4 flex flex-col items-center justify-start">
                  <h4 className="details-section-title">
                    <span className="details-title-dot"></span> {t("tuition_fees")}
                  </h4>
                  <div className="fees-box">
                    <span className="fees-amount">{selectedCollege.tuition_fee}</span>
                    <span className="fees-currency">{t("usd_annually")}</span>
                  </div>
                  <div className="fees-bg-icon">🎓</div>
                </div>

                <div className="border-l border-gray-100 pl-4">
                  <h4 className="details-section-title">
                    <span className="details-title-dot"></span>{t("academic_calendar")}
                  </h4>
                  <div className="calendar-list">
                    {selectedCollege.academic_calendar}
                  </div>
                </div>

              </div>

              <div className="cta-submit-box" onClick={handleApplyClick}>
                <button className="btn-apply-now"> {t("apply")}</button>
              </div>

              {applyForm && <FormApply />}

            </div>
          ) : (
            <div className="placeholder-box">
              <div className="placeholder-icon">👈</div>
              <p className="placeholder-text">{t("select_faculty_message")}</p>
            </div>
          )}

        </div>
      </div>
    </>
  );
}