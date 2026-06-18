import { useState } from 'react';
import { useTranslation } from 'react-i18next';

const AdvertisementCard = ({ adv, image }) => {
  const [isExpanded, setIsExpanded] = useState(false);
  const { t } = useTranslation();

  return (
    <div className={`article-card ${isExpanded ? 'card-expanded' : ''}`}>
      <div className="card-img-wrapper">
        <img 
          src={image} 
          alt={adv.title} 
          className="article-card-img"
        />
      </div>
      
      <div className="card-content-wrapper">
        <h2 className="article-title">{adv.title}</h2>
        
        <p className={`article-content ${isExpanded ? 'block line-clamp-none' : 'line-clamp-3'}`}>
          {adv.body}
        </p>
        
        <button 
          className="read-more-btn"
          onClick={() => setIsExpanded(!isExpanded)}
        >
          {isExpanded ? t('show_less') : t('read_more')}
        </button>
      </div>
    </div>
  );
};

export default AdvertisementCard;