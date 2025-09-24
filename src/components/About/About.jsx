import React from 'react';
import { useTranslation } from 'react-i18next';
import './About.css';

const About = () => {
  const { t } = useTranslation();

  const advantagesList = t("about.about_us.advantages_list", { returnObjects: true }) || [];
  const infoBoxes = t("about.about_us.info_boxes", { returnObjects: true }) || [];

  return (
    <div className="about-section">
      <div className="container">
        {/* Services Section */}
        <div className="services-container">
          <div className="section-header">
            <h2>{t("about.services.services_title")}</h2>
            <p className="subtitle">{t("about.services.services_subtitle")}</p>
          </div>
          <div className="service-details-row">
            <div className="service-text-content">
              <p>{t("about.services.service_intro")}</p>
              <ul>
                <li><span>{t("about.services.service1_weight")}</span> {t("about.services.service1_range")}</li>
                <li><span>{t("about.services.service1_routes")}</span> {t("about.services.service1_routes_detail")}</li>
              </ul>

              <h3 className="service-title">{t("about.services.service2_title")}</h3>
              <p>{t("about.services.service2_text")}</p>
              <ul>
                <li><span>{t("about.services.service2_weight")}</span> {t("about.services.service2_range")}</li>
                <li><span>{t("about.services.service2_routes")}</span> {t("about.services.service2_routes_detail")}</li>
              </ul>
              <p className="service-extra-info">{t("about.services.service_extra_info")}</p>
            </div>
            <div className="service-image-container">
              <img src="https://www.wtlogistic.uz/assets/About-left-bg-D-sG5c5Z.png" alt={t("about.services.service_image_alt")} />
            </div>
          </div>
        </div>

        {/* About Us Section */}
        <div className="about-us-container white-background">
          <div className="section-header">
            <h2>{t("about.about_us.about_title")}</h2>
            <p>{t("about.about_us.about_subtitle")}</p>
          </div>

          <h3 className="about-title">{t("about.about_us.advantages_title")}</h3>
          <ul className="advantages-list">
            {advantagesList.map((item, index) => (
              <li key={index}><span>{item}</span></li>
            ))}
          </ul>

          <div className="info-box-grid">
            {infoBoxes.map((box, index) => (
              <div key={index} className={`info-box ${box.contact ? 'contact-info' : ''}`}>
                <p>{box.text}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default About;
