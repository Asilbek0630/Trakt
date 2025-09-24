import React, { useState } from 'react';
import { useTranslation } from 'react-i18next';
import './Transport.css';

const Transport = () => {
  const { t } = useTranslation();
  const [activeTab, setActiveTab] = useState('konstruksiya');
  const [activeDelivery, setActiveDelivery] = useState(0);

  const handleTabClick = (tabName) => {
    setActiveTab(tabName);
  };

  const handleDotClick = (index) => {
    setActiveDelivery(index);
  };

  const deliveryContent = t("transport.delivery_content", { returnObjects: true });
  const visibleDelivery = deliveryContent.slice(activeDelivery, activeDelivery + 3);

  const tabsContent = t("transport.tabs_content", { returnObjects: true });
  const currentContent = tabsContent[activeTab];

  return (
    <div className="transport-section">
      <div className="container">
        <div className="reliability-section">
          <div className="section-header">
            <h2>{t("transport.reliability.title")}</h2>
            <p className="subtitle">{t("transport.reliability.subtitle")}</p>
          </div>

          <div className="advantages-grid">
            {t("transport.reliability.advantages", { returnObjects: true }).map((adv, index) => (
              <div key={index} className="advantage-card">
                <h4>{adv.title}</h4>
                <p>{adv.description}</p>
              </div>
            ))}
          </div>

          <div className="delivery-options-grid">
            {visibleDelivery.map((item, index) => (
              <div key={index} className="delivery-card">
                <img src={item.image} alt={item.title} className="delivery-image" />
                <h3>{item.title}</h3>
                <p>{item.description}</p>
                <button>{t("transport.buttons.order")}</button>
              </div>
            ))}
          </div>

          <div className="dots-navigation">
            {deliveryContent.map((_, index) => (
              <span
                key={index}
                className={`dot ${activeDelivery === index ? 'active' : ''}`}
                onClick={() => handleDotClick(index)}
              ></span>
            ))}
          </div>
        </div>

        <div className="truck-info-section">
          <div className="section-header">
            <h2>
              {t("transport.trucks.title")} <span className="highlight">{currentContent.title}</span>
            </h2>
          </div>

          <div className="truck-tabs">
            {Object.keys(tabsContent).map((tabKey) => (
              <button
                key={tabKey}
                className={`tab-button ${activeTab === tabKey ? 'active' : ''}`}
                onClick={() => handleTabClick(tabKey)}
              >
                {tabKey}
              </button>
            ))}
          </div>

          <div className="truck-details-row">
            <div className="truck-image-container">
              <img src={currentContent.image} alt={currentContent.title} />
            </div>
            <div className="truck-specs-container">
              <h4>{currentContent.title}</h4>
              <p className="specs-description">{currentContent.description}</p>

              <div className="volume-selection">
                {currentContent.volumeOptions.map((option, index) => (
                  <div key={index} className={`volume-option ${option.active ? 'active' : ''}`}>
                    <p>{option.m3}</p>
                    <p>{option.t}</p>
                  </div>
                ))}
              </div>

              <div className="tech-specs">
                {currentContent.specs.map((spec, index) => (
                  <p key={index}>
                    <span>{spec.label}:</span> {spec.value}
                  </p>
                ))}
              </div>
              <button className="order-button">{t("transport.buttons.order")}</button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Transport;
