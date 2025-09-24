import React from 'react';
import { useTranslation } from 'react-i18next';
import './Hero.css';

const HeroSection = () => {
  const { t } = useTranslation();

  return (
    <div className="hero-section">
      <div className="container">
        <div className="hero-content">
          <h1>{t("Hero.hero_title")}</h1>
          <p>{t("Hero.hero_text")}</p>
          <button className="start-button">{t("Hero.hero_button")}</button>
        </div>
      </div>
    </div>
  );
};

export default HeroSection;
