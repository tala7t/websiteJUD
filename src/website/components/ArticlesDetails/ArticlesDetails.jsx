import './ArticlesDetailes.css';
import { useNavigate } from 'react-router-dom';
import { useParams } from 'react-router-dom';
import { useAPI } from '../../context/API';
import { useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import { Helmet } from 'react-helmet-async';

const ArticlesDetails = () => {
    const { id } = useParams();
    const navigate = useNavigate();
    const { data, fetchArticleData } = useAPI();
    const { t, i18n } = useTranslation();

    useEffect(() => {
        fetchArticleData(id);
    }, [id, fetchArticleData]);

    if (!data?.articleData) {
        return (
            <div style={{ padding: "100px 20px", textAlign: "center", fontSize: "18px" }}>
                <h1>{t("article_not_found") || "Article Not Found"}</h1>
            </div>
        );
    }

    const lang = i18n.language === 'ar' ? 'ar' : 'en';
    const siteName = t("site_name");
    
    // Fallback configurations for multi-lingual content structures
    const articleTitle = lang === 'ar' ? (data.articleData.title_ar || data.articleData.title_en) : data.articleData.title_en;
    const articleContent = lang === 'ar' ? (data.articleData.content_ar || data.articleData.content || data.articleData.content_en) : (data.articleData.content_en || data.articleData.content);
    
    const pageTitle = `${articleTitle} | ${siteName}`;
    // Generate a clean snippet out of the full text body for SEO meta summaries
    const pageDesc = articleContent?.substring(0, 155) + "...";

    return (
        <>
            <Helmet>
                <title>{pageTitle}</title>
                <meta name="description" content={pageDesc} />
                <html lang={lang} dir={lang === 'ar' ? 'rtl' : 'ltr'} />
                
                <meta property="og:title" content={pageTitle} />
                <meta property="og:description" content={pageDesc} />
                {data.articleData.image && <meta property="og:image" content={data.articleData.image} />}
                <meta property="og:type" content="article" />
            </Helmet>

            <div className='articles-details'>
                <img src={data.articleData.image} alt={articleTitle || 'Article header decoration'}/>
                <div className='articles-body'>
                    <h1 className='detail-title'>{articleTitle}</h1>
                    <p className='details-sub'>{articleContent}</p>
                </div>
                <button className='details-btn' onClick={() => navigate('/news/articles')}>
                    {t("back") || "Back"}
                </button>
            </div>
        </>
    );
}

export default ArticlesDetails;