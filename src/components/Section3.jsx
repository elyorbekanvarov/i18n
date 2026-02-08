import React from "react";
import { useTranslation } from "react-i18next";

function Section3() {
  const { t } = useTranslation();

  return (
    <section className="section3" id="contact">
      <div className="container">
        <div className="touch">
          <p>{t("form.badge")}</p>
        </div>

        <div className="ready">
          <h2>{t("form.title")}</h2>
          <div></div>
        </div>

        <p id="have">{t("form.subtitle")}</p>

        <form className="section3-form">
          <label>
            {t("form.name")}
            <input type="text" placeholder="John Doe" required/>
          </label>

          <label>
            {t("form.email")}
            <input type="email" placeholder="john@example.com" required/>
          </label>

          <label>
            {t("form.message")}
            <textarea placeholder="Tell us what you'd like to learn..." />
          </label>

          <button type="submit" className="section3-btn">
            <img src="/images/send.png" alt="send" />
            <span>{t("form.button")}</span>
          </button>
        </form>
      </div>
    </section>
  );
}

export default Section3;
