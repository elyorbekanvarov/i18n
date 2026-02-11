import React from "react";
import { useTranslation } from "react-i18next";
import { useForm } from "react-hook-form";
function Section3() {
  const { t } = useTranslation();

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm();

  const onSubmit = (data) => {
    console.log("Form Data:", data);
    reset();
  };

  return (
    <section className="section3" id="contact">
      <div className="container">
        <div className="touch">
          <p>{t("form.badge")}</p>
        </div>

        <div className="ready">
          <h2>{t("form.title")}</h2>
          <div>
            <h3>Learning</h3>
          </div>
        </div>
        <p id="have">{t("form.subtitle")}</p>
        <form className="section3-form" onSubmit={handleSubmit(onSubmit)}>
          <label>
            {t("form.name")}
            <input
              type="text"
              placeholder="John Doe"
              {...register("name", {
                required: "Name is required",
                minLength: {
                  value: 3,
                  message: "Minimum 3 characters",
                },
              })}
            />
            {errors.name && (
              <span className="error">{errors.name.message}</span>
            )}
          </label>
          <label>
            {t("form.email")}
            <input
              type="email"
              placeholder="john@example.com"
              {...register("email", {
                required: "Email is required",
                pattern: {
                  value:
                    /^[a-zA-Z0-9_.+-]+@[a-zA-Z0-9-]+\.[a-zA-Z0-9-.]+$/,
                  message: "Invalid email format",
                },
              })}
            />
            {errors.email && (
              <span className="error">{errors.email.message}</span>
            )}
          </label>
          <label>
            {t("form.message")}
            <textarea
              placeholder="Tell us what you'd like to learn..."
              {...register("message", {
                required: "Message is required",
                minLength: {
                  value: 10,
                  message: "Minimum 10 characters",
                },
              })}
            />
            {errors.message && (
              <span className="error">{errors.message.message}</span>
            )}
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
