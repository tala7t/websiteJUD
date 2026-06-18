import locationIcon from '../../../assets/website/all-icon/map.png'
import emailIcon from '../../../assets/website/all-icon/email.png'
import { useTranslation } from 'react-i18next'

const Topheader = () => {
    const { t } = useTranslation();
    const googleMapsUrl = "https://maps.google.com/?q=جامعة+الجزيرة+الخاصة+غباغب+درعا";

    return (
        <div className="header-top">
            <div className="container mx-auto px-4">
                <div className="flex items-center justify-between">
                    <div>
                        <div className="header-contact">
                            <ul>
                                <a href={googleMapsUrl} target='blank'
                                 rel="noopener noreferrer"
>
                                    <li >
                                    <img src={locationIcon} alt="icon" className='w-4 h-4 object-contain'/>
                                    <span>{t('location')}</span>
                                </li>
                                </a>
                                <a href="mailto:info@jude.edu.sy">
                                     <li>
                                    <img src={emailIcon} alt="icon" className='w-4 h-4 object-contain'/>
                                    <span>{t('footer_contact_us')}</span>
                                </li>
                                </a>
                               
                            </ul>
                        </div>
                    </div>
                    <div>
                        <div className="header-opening-time">
                            <p>{t('opening_hours')}</p>
                        </div>
                    </div>
                </div> 
            </div> 
        </div> 
    )
}

export default Topheader;