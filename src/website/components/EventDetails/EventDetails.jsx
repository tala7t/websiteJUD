import './EventDetails.css';
import { useAPI } from '../../context/API';
import { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import TransitionPage from '../Transition/TransitionPage';
import { useTranslation } from 'react-i18next';
import { Helmet } from 'react-helmet-async';

const EventDetails = () => {
    const { data, fetchEventData } = useAPI();
    const { id } = useParams();
    const navigate = useNavigate();
    const { t, i18n } = useTranslation();
    const [isLocalLoading, setIsLocalLoading] = useState(true);

    useEffect(() => {
        const loadData = async () => {
            setIsLocalLoading(true);
            try {
                await fetchEventData(id);
            } catch (error) {
                console.error("Error fetching event:", error);
            } finally {
                setIsLocalLoading(false);
            }
        };
        
        if (id) {
            loadData();
        }
    }, [id, fetchEventData]);

    const lang = i18n.language === 'ar' ? 'ar' : 'en';
    const siteName = t("site_name") || "University";

    // حالة التحميل الأولية لمنع قفز الواجهات
    if (isLocalLoading && !data?.eventData) {
        return (
            <div className="flex items-center justify-center min-h-[400px]" style={{ padding: "100px 20px" }}>
                <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-blue-600"></div>
            </div>
        );
    }

    if (!data?.eventData || String(data.eventData.id) !== String(id)) {
        return (
            <div style={{ padding: "100px 20px", textAlign: "center", fontSize: "18px" }}>
                <h1 className="text-xl font-bold text-gray-700">{t("event_not_found") || "Event Not Found"}</h1>
                <button 
                    className="mt-4 px-4 py-2 bg-blue-600 text-white rounded-md"
                    onClick={() => navigate('/news/events')}
                >
                    {t("back") || "Back"}
                </button>
            </div>
        );
    }

    const eventTitle = lang === 'ar' ? (data.eventData.title_ar || data.eventData.title_en) : data.eventData.title_en;
    const eventDesc = lang === 'ar' ? (data.eventData.description_ar || data.eventData.description || data.eventData.description_en) : (data.eventData.description_en || data.eventData.description);
    
    const pageTitle = `${eventTitle || t("event_details")} | ${siteName}`;
    const pageDesc = eventDesc ? `${eventDesc.substring(0, 155)}...` : pageTitle;

    return (
        <>
            <Helmet>
                <title>{pageTitle}</title>
                <meta name="description" content={pageDesc} />
                <html lang={lang} dir={lang === 'ar' ? 'rtl' : 'ltr'} />
                
                <meta property="og:title" content={pageTitle} />
                <meta property="og:description" content={pageDesc} />
                {data.eventData.image && <meta property="og:image" content={data.eventData.image} />}
                <meta property="og:type" content="article" />
            </Helmet>

            <TransitionPage>
                <article className="articles-details container mx-auto px-4 py-8 max-w-4xl">
                    {data.eventData.image && (
                        <div className="w-full h-[400px] overflow-hidden rounded-xl mb-6">
                            <img 
                                src={data.eventData.image} 
                                alt={eventTitle || 'Event Header Image'} 
                                className="w-full h-full object-cover"
                            />
                        </div>
                    )}

                    <div className="articles-body">
                        <h1 className="detail-title text-2xl md:text-4xl font-bold mb-4 text-gray-900">{eventTitle}</h1>

                        {data.eventData.event_date && (
                            <p className="details-text text-sm text-gray-500 mb-6 flex items-center gap-x-2">
                                <span dir="ltr">{data.eventData.event_date}</span>
                            </p>
                        )}

                        <div className="details-sub text-gray-700 text-lg leading-relaxed whitespace-pre-line mb-8">
                            {eventDesc}
                        </div>
                    </div>

                    <button
                        className="details-btn px-6 py-2.5 bg-gray-100 hover:bg-gray-200 text-gray-800 font-medium rounded-lg transition-colors duration-200"
                        onClick={() => navigate('/news/events')}
                    >
                        {t("back") || "Back"}
                    </button>
                </article>
            </TransitionPage>
        </>
    );
}

export default EventDetails;