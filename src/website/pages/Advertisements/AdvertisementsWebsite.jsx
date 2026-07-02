import Banner from '../../components/Banner/Banner'; 
import './AdvertisementsWebsite.css';
import { useAPI } from '../../context/API';
import { useEffect, useState } from 'react';
import { Helmet } from 'react-helmet-async'; 
import { useTranslation } from 'react-i18next'; 
import image from '../../../assets/website/Events/events2.jpg'
import AdvertisementCard from './AdvertisementCard'; 

const AdvertisementsWebsite = () => {
  const { fetchAdvertisements, data } = useAPI();
  const [searchTerm, setSearchTerm] = useState('');
  const { i18n, t } = useTranslation();

  useEffect(() => {
    const delay = setTimeout(() => {
      const query = `?search=${searchTerm}&university=&date_from=&date_to=&ordering=-date`
      fetchAdvertisements(query);
    }, 500)

    return () => clearTimeout(delay)
  }, []);

  const lang = i18n.language === 'ar' ? 'ar' : 'en';

  const siteName = t('site_name'); 
  const dynamicTitle = searchTerm 
    ? `${t('search_for')}: ${searchTerm} | ${siteName}`
    : `${t('advertisements_page_title')} | ${siteName}`;

  const dynamicDescription = searchTerm
    ? `${t('search_results_for')} "${searchTerm}" ${t('in_advertisements')}`
    : t('advertisements_page_desc');

  return (
    <>
      <Helmet>
        <title>{dynamicTitle}</title>
        <meta name="description" content={dynamicDescription} />
        <html lang={lang} dir={lang === 'ar' ? 'rtl' : 'ltr'} />
        
        <meta property="og:title" content={dynamicTitle} />
        <meta property="og:description" content={dynamicDescription} />
        <meta property="og:image" content={image} />
        <meta property="og:type" content="website" />
      </Helmet>

      <Banner title={t('advertisements_banner_title')} />
      
      <div className='advertisements-container'>
        <div className="search-wrapper">
          <input 
            type='text'
            placeholder={t('search_placeholder')}
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="search-input"
          />
        </div>

        <div className="advertisements-grid">
          {data?.advertisements?.length > 0 ? (
            data.advertisements.map((adv) => (
              <AdvertisementCard key={adv.id} adv={adv} image={image} />
            ))
          ) : (
            <div className="no-results">
              {t('no_advertisements_found')}
            </div>
          )}
        </div>
      </div>
    </>
  );
}

export default AdvertisementsWebsite;