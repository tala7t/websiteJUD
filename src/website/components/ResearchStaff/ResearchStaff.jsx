import { useData } from "../../context/StateData";
import { useTranslation } from "react-i18next";
import './ResearchStaff.css';
import { useAPI } from "../../context/API";
import { Helmet } from "react-helmet-async"; 

const ResearchStaff = () => {
  const { selectedResearch, setSelectedResearch, selectedStaff, setSelectedStaff } = useData();
  const { data } = useAPI(); 
  const { t, i18n } = useTranslation();

  const lang = i18n.language === 'ar' ? 'ar' : 'en';

  if (!selectedStaff) {
    return <div className="profile-container">{lang === 'ar' ? 'جاري تحميل بيانات الموظف...' : 'Loading staff data...'}</div>;
  }

  const staffResearches = data?.research?.filter(
    (res) => String(res.staff) === String(selectedStaff.id)
  ) || [];

  const seoTitle = selectedResearch 
    ? `${selectedResearch.title} | ${selectedStaff.currentName}`
    : `${selectedStaff.currentName} - ${selectedStaff.currentTitle} | ${lang === 'ar' ? 'أعضاء هيئة التدريس' : 'Faculty Staff'}`;

  const seoDescription = selectedResearch 
    ? selectedResearch.abstract?.substring(0, 160) 
    : `${selectedStaff.currentBio || selectedStaff.currentTitle || ''} - ${selectedStaff.currentDeptName || ''}`.substring(0, 160);

  return (
    <div className="profile-container">
      <Helmet>
        <title>{seoTitle}</title>
        <meta name="description" content={seoDescription} />
        <meta property="og:title" content={seoTitle} />
        <meta property="og:description" content={seoDescription} />
        <meta property="og:type" content="article" />
        <meta name="twitter:card" content="summary" />
        <meta name="twitter:title" content={seoTitle} />
        <meta name="twitter:description" content={seoDescription} />
      </Helmet>

      <button 
        className="back-btn" 
        onClick={() => selectedResearch ? setSelectedResearch(null) : setSelectedStaff(null)}
      >
        {lang === 'ar' ? '→ رجوع' : '← Back'}
      </button>

      {!selectedResearch ? (
        <>
          <div className="profile-header-card">
            <div className="profile-bio-summary">
              <h3>{lang === 'ar' ? 'نبذة عني' : 'About Me'}</h3>
              <p>{selectedStaff.currentBio || t("not_available")}</p>
            </div>

            <div className="profile-main-info">
              <div className="profile-large-avatar">
                {selectedStaff.currentName?.charAt(0) || '👤'}
              </div>
              <h2>{selectedStaff.currentName}</h2>
              <p className="profile-rank">{selectedStaff.currentTitle}</p>
              <p className="profile-dept-text">{selectedStaff.currentDeptName}</p>
              
              <div className="profile-contact-details">
                {selectedStaff.email && <span>📧 {selectedStaff.email}</span>}
                {selectedStaff.phone && <span>📞 {selectedStaff.phone}</span>}
                {selectedStaff.office && <span>🏢 {selectedStaff.office}</span>}
              </div>
            </div>
          </div>

          <div className="research-section-title">
            <h3>{lang === 'ar' ? 'البحث العلمي' : 'Scientific Research'}</h3>
          </div>

          <div className="research-list">
            {staffResearches.length > 0 ? (
              staffResearches.map((research, idx) => (
                <div className="research-item-card" key={research.id || idx}>
                  <div className="research-icon">📄</div>
                  <div className="research-details">
                    <h4>{research.title}</h4>
                    <p className="truncate-2-lines">{research.abstract}</p>
                    <span className="research-date">📅 {research.published_date}</span>
                  </div>
                  <button className="view-research-btn" onClick={() => setSelectedResearch(research)}>
                    {lang === 'ar' ? 'عرض البحث ↗' : 'View Research ↗'}
                  </button>
                </div>
              ))
            ) : (
              <p className="no-research-msg">
                {lang === 'ar' ? 'لا توجد أبحاث منشورة حالياً لهذا الأستاذ.' : 'No research published for this staff member.'}
              </p>
            )}
          </div>
        </>
      ) : (
        <div className="research-detail-view animate-fade-in">
          <div className="research-detail-header">
            <span className="research-detail-badge">📄 {lang === 'ar' ? 'بحث علمي منشور' : 'Published Research'}</span>
            <span className="research-detail-date">📅 {selectedResearch.published_date}</span>
          </div>
          
          <h1 className="research-detail-title">{selectedResearch.title}</h1>
          
          <div className="research-detail-abstract-box">
            <h3>{lang === 'ar' ? 'ملخص البحث (Abstract)' : 'Abstract'}</h3>
            <p>{selectedResearch.abstract}</p>
          </div>

          {selectedResearch.url && (
            <div className="research-url-display-box">
              <h3>{lang === 'ar' ? 'رابط البحث:' : 'Research URL:'}</h3>
              <a 
                href={selectedResearch.url} 
                target="_blank" 
                rel="noopener noreferrer" 
                className="research-direct-link"
              >
                {selectedResearch.url}
              </a>
            </div>
          )}
        </div>
      )}
    </div>
  );
};

export default ResearchStaff;