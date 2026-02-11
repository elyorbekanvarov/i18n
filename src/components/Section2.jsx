import React from "react";
import { MdKeyboardArrowRight } from "react-icons/md";
import { useTranslation } from "react-i18next";

function Section2() {
  const { t } = useTranslation();

  return (
    <section className="section2">
      <div className="container">
        <div className="learn-title">
          <p>{t("skills.badge")}</p>
        </div>

        <div className="real-world">
          <h1>{t("skills.title")}</h1>
          <div>
            <h2>Modern Developers</h2>
          </div>
        </div>

        <p id="p">{t("skills.subtitle")}</p>

        <div className="section2-cards">
          <div className="section2-card">
            <img src="/images/weba-site.png" alt="icon" />
            <h3>{t("cards.multiLanguage.title")}</h3>
            <p>{t("cards.multiLanguage.description")}</p>
            <a href="#">
              {t("cards.learnMore")}
              <MdKeyboardArrowRight />
            </a>
          </div>

          <div className="section2-card">
            <img src="/images/email.png" alt="icon" />
            <h3>{t("cards.contactForm.title")}</h3>
            <p>{t("cards.contactForm.description")}</p>
            <a href="#">
              {t("cards.learnMore")}
              <MdKeyboardArrowRight />
            </a>
          </div>

          <div className="section2-card">
            <img src="/images/modern.png" alt="icon" />
            <h3>{t("cards.bestPractices.title")}</h3>
            <p>{t("cards.bestPractices.description")}</p>
            <a href="#">
              {t("cards.learnMore")}
              <MdKeyboardArrowRight />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Section2;
