import React from "react";
import { FaArrowRight } from "react-icons/fa";
import { useTranslation } from "react-i18next";
import { motion } from "framer-motion";

function Section1() {
  const { t } = useTranslation();

  return (
    <section className="section1">
      <div className="container section1-wrapper">
        <motion.div
          className="section1-title"
          initial={{ opacity: 0, y: 60 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <div className="start">
            <p>{t("hero.badge")}</p>
          </div>

          <div className="section1-bgc">
            <h1>Learn Modern Web Development</h1>
          </div>

          <p className="p">{t("hero.description")}</p>

          <div className="section1-btns">
            <button>
              {t("hero.button")}
              <FaArrowRight />
            </button>
            <button>
              <img src="/images/contact-us.png" alt="icon" width={16} />
              {t("nav.contact")}
            </button>
          </div>

          <div className="results">
            <div>
              <h4>1,000+</h4>
              <p>{t("stats.students")}</p>
            </div>
            <div>
              <h4>50+</h4>
              <p>{t("stats.projects")}</p>
            </div>
            <div>
              <h4>4.9★</h4>
              <p>{t("stats.rating")}</p>
            </div>
          </div>
        </motion.div>

        <motion.div
          className="section1-img"
          initial={{ opacity: 0, x: 80 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 1 }}
        >
          <img src="/images/section1-img.jpg" alt="img" width={644} />
        </motion.div>
      </div>
      <div className="section1-react">
        <img
          src="/images/section1-react.png"
          alt="icon"
          width={102.45}
          height={58}
        />
      </div>
      <div className="section1-i18n">
        <img src="/images/i18n.png" alt="icon" width={92.47} height={58} />
      </div>
    </section>
  );
}

export default Section1;
