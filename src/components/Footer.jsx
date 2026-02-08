import React from "react";
import { useTranslation } from "react-i18next";

function Footer() {
  const { t } = useTranslation();

  return (
    <footer className="footer">
      <div className="footer-wrapper container">
        <div className="footer-logo">
          <img src="/images/logo.svg" alt="logo" />
          <p>© 2026 Web Education. {t("footer.rights")}</p>
        </div>

        <div className="footer-p">
          <p>{t("footer.privacy")}</p>
          <p>{t("footer.terms")}</p>
        </div>

        <div className="footer-links">
          <a href="#"><img src="/images/github.png" alt="icon" /></a>
          <a href="#"><img src="/images/twitter.png" alt="icon" /></a>
          <a href="#"><img src="/images/linkedln.png" alt="icon" /></a>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
