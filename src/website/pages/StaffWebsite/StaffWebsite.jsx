
import Banner from '../../components/Banner/Banner';
import './StaffWebsite.css';
import { useAPI } from '../../context/API';
import { useEffect } from 'react';
import TransitionPage from '../../components/Transition/TransitionPage';
import { useTranslation } from 'react-i18next';
import { Helmet } from 'react-helmet-async';

const StaffWebsite = () => {

  const { data, fetchStaff, fetchDepartments } = useAPI();
  const { t, i18n } = useTranslation();

  useEffect(() => {
    const getData = async () => {
      await fetchDepartments();
      await fetchStaff();
    };
    getData();
  }, []);

  const lang = i18n.language === 'ar' ? 'ar' : 'en';

  const pageTitle = `${t('staff')} | ${t('site_name')}`;
  const pageDesc = t('staff_description');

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

      <Banner title={t('staff')} />

      <TransitionPage>
        <div className="staff">
          <div className="staff-page-header">
            <h1>{t('our_staff')}</h1>

            <p className="staff-page-subtitle">
              {t('staff_subtitle')}
            </p>
          </div>

          <div className="staff-page">
            {data?.staff?.map((item, index) => {
              const matchingDept = data?.departments?.find(
                (d) => String(d.id) === String(item.department)
              );

              const currentName =
                lang === 'ar'
                  ? item.full_name_ar || item.full_name
                  : item.full_name;

              const currentTitle =
                lang === 'ar'
                  ? item.title_ar || item.title
                  : item.title;

              const currentBio =
                lang === 'ar'
                  ? item.bio_ar || item.bio
                  : item.bio;

              const currentDeptName = matchingDept
                ? lang === 'ar'
                  ? matchingDept.name_ar || matchingDept.name_en
                  : matchingDept.name_en
                : t('not_available');

              const currentStaffType =
                lang === 'ar'
                  ? item.staff_type_ar || item.staff_type
                  : item.staff_type;

              return (
                <div className="staff-card" key={item.id || index}>
                  <div className="staff-header">
                    <div className="staff-avatar">
                      {currentName ? currentName.charAt(0) : '?'}
                    </div>

                    <h2>{currentName}</h2>

                    <p className="staff-title">
                      {currentTitle || t('not_available')}
                    </p>
                  </div>

                  <div className="staff-body">
                    <p className="staff-bio">
                      {currentBio || t('not_available')}
                    </p>

                    {item.email && (
                      <p className="staff-email">
                        <a href={`mailto:${item.email}`}>
                          {item.email}
                        </a>
                      </p>
                    )}

                    <div className="staff-meta">
                      <span>
                        {t('department')}: {currentDeptName}
                      </span>

                      <span>
                        {t('type')}: {currentStaffType || t('not_available')}
                      </span>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </TransitionPage>
    </>
  );
};

export default StaffWebsite;
