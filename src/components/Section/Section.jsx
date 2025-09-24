import React from 'react';
import { useTranslation } from 'react-i18next';
import './Section.css';

const FeaturesSection = () => {
  const { t } = useTranslation();

  const advantages = t("advantages", { returnObjects: true });
  const services = t("service_items", { returnObjects: true });
  const featuresSection = t("features_section", { returnObjects: true });
  const servicesTitle = t("services_title", { defaultValue: "Bizning Xizmatlar" });

  return (
    <div className="features-section">
      <div className="container">
        <div className="section-header">
          <h2>{featuresSection.title} <span className="highlight">{featuresSection.highlight}</span></h2>
          <p className="subtitle">{featuresSection.subtitle}</p>
        </div>

        <div className="advantages-grid">
          {advantages.map((item, index) => (
            <div key={index} className="advantage-card">
              <div className="card-image-wrapper">
                <img src={item.image} alt={item.title} className="advantage-image" />
              </div>
              <h4>{item.title}</h4>
              <p>{item.description}</p>
            </div>
          ))}
        </div>

        <div className="section-header services-header">
          <h2>{servicesTitle}</h2>
        </div>

        <div className="services-grid">
          {services.map((item, index) => (
            <div key={index} className="service-card">
              <div className="service-image-wrapper">
                <img src={item.image} alt={item.title} className="service-image" />
              </div>
              <h5>{item.title}</h5>
              <p>{item.description}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default FeaturesSection;
