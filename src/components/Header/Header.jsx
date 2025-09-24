import React from "react";
import { useTranslation } from "react-i18next";
import i18n from "../../assets/i18n.js/i18n"; 
import logo from "./emagis/logo.png";
import "./Header.css";

export default function Header() {
  const { t } = useTranslation();

  const changeLanguage = (lng) => {
    i18n.changeLanguage(lng);  
  };

  return (
    <header className="header">
      <div className="container">
        <div className="header-inner">
          <div className="logo-box">
            <img src={logo} alt="WTL Logo" className="logo" />
            <span className="company-name">Transport-ekspedit­siya</span>
          </div>

          <nav className="nav">
            <a href="#home">{t("home")}</a>
            <a href="#about">{t("about_nav")}</a>
            <a href="#services">{t("services_nav")}</a>
            <a href="#shipments">{t("shipments")}</a>
            <a href="#benefits">{t("benefits")}</a>
            <a href="#contact">{t("contact")}</a>
          </nav>

          <div className="actions">
            <button className="btn-primary">{t("btn")}</button>
            <div className="flags">
              <img
                src="https://www.wtlogistic.uz/assets/flag-uzb-CHvUW7cG.jpg"
                alt="O'zbek"
                onClick={() => changeLanguage("uz")}
              />
              <img
                src="https://i.pinimg.com/1200x/9e/b6/5d/9eb65d2d242682841c2b1a93416fa2ce.jpg"
                alt="Русский"
                onClick={() => changeLanguage("ru")}
              />
              <img
                src="https://www.wtlogistic.uz/assets/flag-usa-BS9dwa41.jpeg"
                alt="English"
                onClick={() => changeLanguage("en")}
              />
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}
