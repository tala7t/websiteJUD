import './MessageDean.css';
import { useParams } from 'react-router-dom';
import { useNavigate } from 'react-router-dom';
import TransitionWhileInterview from '../../../components/Transition/TransitionWhileInterview';
import { useTranslation } from "react-i18next";
import { Helmet } from 'react-helmet-async';

const MessageDean = () => {
    const { id } = useParams();
    const navigate = useNavigate();
    const { t, i18n } = useTranslation();
    
    const Dean = [
        {
            id: 'pharmacy',
            "message": "dean_pharmacy_message",
            "title": "dean_pharmacy_title",
        },
        {
            id: 'information',
            "message": "dean_it_message",
            "title": "dean_it_title"
        },
        {
            id: 'architecture',
            'message': "dean_architecture_message",
            'title': "dean_architecture_title",
        },
        {
            id: "business",
            'message': "dean_business_message",
            "title": "dean_business_title",
        },
        {
            id: 'civil',
            'message': "dean_civil_message",
            "title": "dean_civil_title"
        },
    ];

    const dean = Dean.find(item => item.id === id);

    if (!dean) {
        return <h2>{t("message_not_found") || "Message not found"}</h2>;
    }

    const lang = i18n.language === 'ar' ? 'ar' : 'en';
    const siteName = t("site_name");
    const pageTitle = `${t(dean.title)} | ${siteName}`;
    const pageDesc = t(dean.message).substring(0, 155) + '...';

    return (
      <TransitionWhileInterview dir='x' num={-100}>
        <Helmet>
            <title>{pageTitle}</title>
            <meta name="description" content={pageDesc} />
            <html lang={lang} dir={lang === 'ar' ? 'rtl' : 'ltr'} />
            
            <meta property="og:title" content={pageTitle} />
            <meta property="og:description" content={pageDesc} />
            <meta property="og:type" content="website" />
        </Helmet>
      
        <div className="dean">
            <div className="dean-content">
                <p className='dean-message'>{t(dean.message)}</p>
                <h3 className='dean-title'>{t(dean.title)}</h3>
                <div className='dean-button'>
                    <button onClick={() => navigate(-1)} className='dean-back'>
                        {t("back_button")}
                    </button>
                </div>
            </div>
        </div>
      </TransitionWhileInterview>
    );
}

export default MessageDean;