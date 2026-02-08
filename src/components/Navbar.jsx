import React, { useState } from "react";
import { useTranslation } from "react-i18next";
import Section1 from "./Section1";

function Navbar() {
  const { t, i18n } = useTranslation();
  const [lang, setLang] = useState(i18n.language || "uz");

  const changeLang = (lng) => {
    setLang(lng);
    i18n.changeLanguage(lng);
    localStorage.setItem("lang", lng);
  };

  return (
    <>
      <nav className="navbar container">
        <div className="logo">
          <img src="/images/logo.svg" alt="logo" width={168.44} height={36} />
        </div>

        <ul className="ul">
          <a href="#features">{t("nav.features")}</a>
          <a href="#contact">{t("nav.contact")}</a>
        </ul>

        <div className="uzen">
          <button
            className={lang === "uz" ? "active" : ""}
            onClick={() => changeLang("uz")}
          >
            UZ
          </button>
          <button
            className={lang === "en" ? "active" : ""}
            onClick={() => changeLang("en")}
          >
            EN
          </button>
        </div>
      </nav>

      <Section1 />
    </>
  );
}

export default Navbar;
