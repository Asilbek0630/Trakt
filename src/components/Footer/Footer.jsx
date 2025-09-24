import React from "react";
import { useTranslation } from "react-i18next";
import { FaFacebookF, FaInstagram, FaTelegramPlane, FaLinkedinIn, FaYoutube } from "react-icons/fa";
import "./Footer.css";

const Footer = () => {
  const { t } = useTranslation();

  return (
    <div>
      <section className="offer">
        <div className="offer-overlay">
          <div className="offer-box">
            <h2 className="offer-title">{t("offer.title")}</h2>
            <form className="offer-form">
              <input type="text" placeholder={t("offer.from")} required />
              <input type="text" placeholder={t("offer.to")} required />
              <input type="text" placeholder={t("offer.cargo")} required />
              <input type="tel" placeholder={t("offer.phone")} required />
              <button type="submit" className="btn">
                {t("offer.send")}
              </button>
            </form>
          </div>
        </div>
      </section>

      <footer className="footer">
        <div className="container footer-container">
          <div className="footer-box">
            <h3 className="footer-title">{t("footer.home.title")}</h3>
            <ul>
              <li><a href="#">{t("footer.home.about")}</a></li>
              <li><a href="#">{t("footer.home.services")}</a></li>
              <li><a href="#">{t("footer.home.pricing")}</a></li>
              <li><a href="#">{t("footer.home.tracking")}</a></li>
            </ul>
          </div>

          <div className="footer-box">
            <h3 className="footer-title">{t("footer.contacts.title")}</h3>
            <ul>
              <li>📱 +998 95 560 10 10</li>
              <li>✉️ wadatranscompany@gmail.ua</li>
              <li>📍 Toshkent, Sergeli 3-kvartal, 52</li>
            </ul>
          </div>

          <div className="footer-box">
            <h3 className="footer-title">{t("footer.follow.title")}</h3>
            <div className="socials">
              <a href="https://facebook.com" target="_blank" rel="noreferrer">
                <FaFacebookF />
              </a>
              <a href="https://instagram.com" target="_blank" rel="noreferrer">
                <FaInstagram />
              </a>
              <a href="https://t.me" target="_blank" rel="noreferrer">
                <FaTelegramPlane />
              </a>
              <a href="https://linkedin.com" target="_blank" rel="noreferrer">
                <FaLinkedinIn />
              </a>
              <a href="https://youtube.com" target="_blank" rel="noreferrer">
                <FaYoutube />
              </a>
            </div>
          </div>
        </div>

        <div className="footer-bottom">{t("footer.rights")}</div>
      </footer>
    </div>
  );
};

export default Footer;
