import Banner from '../../components/Banner/Banner'; 
import './JobPostingWebsite.css';
import { useAPI } from '../../context/API';
import { useEffect } from 'react';
import { useTranslation } from "react-i18next";
import JobApplyModel from '../../components/JobApplyModel/JobApplyModel';
import { useData } from '../../context/StateData';
import { Helmet } from 'react-helmet-async';

const JobPostingWebsite = () => {
    const { data, fetchJop } = useAPI();
    const { selectedJob, setSelectedJob } = useData(); 
    const { t, i18n } = useTranslation();

    useEffect(() => {
        fetchJop();
    }, []);

    const lang = i18n.language === 'ar' ? 'ar' : 'en';
    const siteName = t("site_name");
    const pageTitle = `${t("job_posting") || "Job Postings"} | ${siteName}`;
    const pageDesc = t("job_posting_description") || "Explore career opportunities, academic positions, and open job listings at our university.";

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

            <Banner title={t("job_posting")} />
            <div className='jobPosting'>
                <div className='job-gride'>
                    {data?.jobs
    ?.filter((item) => {
        if (!item.deadline) return true;

       const now = new Date().setHours(0,0,0,0);
const deadline = new Date(item.deadline).setHours(0,0,0,0);


       if (isNaN(deadline)) return true;
 const isOpen =
      item.status === "open" ||
      item.status === "مفتوح";

    if (!isOpen) return false;
        return deadline >= now;
    }).map((item, index) => {
                        const jobTitle = lang === 'ar' ? (item.title_ar || item.title || item.title_en) : (item.title_en || item.title);
                        const jobDesc = lang === 'ar' ? (item.description_ar || item.description || item.description_en) : (item.description_en || item.description);
                        const jobReqs = lang === 'ar' ? (item.requirements_ar || item.requirements || item.requirements_en) : (item.requirements_en || item.requirements);
                        const jobType = lang === 'ar' ? (item.job_type_ar || item.job_type) : item.job_type;
                        const jobStatus = lang === 'ar' ? (item.status_ar || item.status) : item.status;

                        return (
                            <div className='job-card' key={index}>
                                <h2>{jobTitle}</h2>
                                <p className='job-unversity'>{t("university_name")}</p>
                                <p className='job-type-status'>
                                    {t("type")}: {jobType} | {t("status")}: {jobStatus}
                                </p>
                                <p className='job-deadline'> {t("deadline")}: {item.deadline}</p>
                                
                                <div className="job-section">
                                    <h3>{t("description")}:</h3>
                                    <p className='job-description'>{jobDesc}</p>
                                </div>
                                
                                <div className="job-section">
                                    <h3 className='job-requirements'>{t("requirements")}:</h3>
                                    <p>{jobReqs}</p>
                                </div>
                                
                                    <button 
                                        className="apply-btn"  
                                        onClick={() => setSelectedJob(item)} 
                                    >
                                        {t("apply_now")}
                                    </button>
                            </div>
                        );
                    })}
                </div>
            </div>
            {selectedJob && <JobApplyModel job={selectedJob} />} 
        </>
    );
}

export default JobPostingWebsite;