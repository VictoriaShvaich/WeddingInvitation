import React, { useState } from "react";
import CustomRadio from "./CustomRadio";
import Button from "./Button";

const EMPTY_FORM = {
  name: "",
  attendance: "",
  foodPref: "",
  mus1: "",
  mus2: "",
};

const REQUIRED_FIELDS = ["name", "attendance", "mus1", "mus2"];

const RsvpForm = ({ text }) => {
  const [formData, setFormData] = useState(EMPTY_FORM);
  const [isLoading, setIsLoading] = useState(false);
  const [submitStatus, setSubmitStatus] = useState(null);

  // Проверка обязательных полей
  const isFormValid = REQUIRED_FIELDS.every(
    (field) =>
      typeof formData[field] === "string" && formData[field].trim() !== "",
  );

  // Обработчик всех полей
  const handleChange = (e) => {
    const { id, name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [id || name]: value,
    }));

    setSubmitStatus(null);
  };

  // Варианты присутствия
  const attendanceOptions = [
    {
      label: text.form.f1.btn1,
      value: "Буду",
    },
    {
      label: text.form.f1.btn2,
      value: "Не смогу",
    },
  ];

  // Отправка формы
  const handleSubmit = async (e) => {
    e.preventDefault();

    if (isLoading) return;

    // Дополнительная проверка
    const missingFields = REQUIRED_FIELDS.filter(
      (field) =>
        typeof formData[field] !== "string" || formData[field].trim() === "",
    );

    if (missingFields.length > 0) {
      setSubmitStatus({
        type: "error",
        message: text.messages.required,
      });

      return;
    }

    setIsLoading(true);
    setSubmitStatus(null);

    try {
      const response = await fetch("https://weddinginvitation-xulq.onrender.com/api/rsvp", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(formData),
      });

      const result = await response.json().catch(() => ({}));

      if (!response.ok || result.success === false) {
        console.error("Ошибка сервера:", result);

        throw new Error(result.message || "SUBMIT_ERROR");
      }

      // Успешная отправка
      setSubmitStatus({
        type: "success",
        message: text.messages.success,
      });

      setFormData({ ...EMPTY_FORM });
    } catch (error) {
      console.error("Ошибка отправки формы:", error);

      setSubmitStatus({
        type: "error",
        message:
          error.message === "Failed to fetch"
            ? text.messages.serverError
            : text.messages.generalError,
      });
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="formBlock padd" data-aos="fade-up">
      <h2>{text.form.h1}</h2>

      <p className="headForm">{text.form.p1}</p>
      <p className="headForm">{text.form.p2}</p>

      <form onSubmit={handleSubmit} noValidate>
        <div className="f1">
          {/* Имя */}
          <div className="inpBlock" data-aos="fade-up">
            <p>{text.form.f1.inp1}</p>

            <input
              type="text"
              id="name"
              value={formData.name}
              onChange={handleChange}
              required
            />
          </div>

          {/* Присутствие */}
          <div className="inpBlock" data-aos="fade-up" data-aos-delay="100">
            <p>{text.form.f1.inp2}</p>

            <CustomRadio
              name="attendance"
              options={attendanceOptions}
              value={formData.attendance}
              onChange={handleChange}
            />
          </div>

          {/* Предпочтения по еде */}
          <div className="inpBlock" data-aos="fade-up" data-aos-delay="200">
            <p>{text.form.f1.inp3}</p>

            <textarea
              id="foodPref"
              value={formData.foodPref}
              onChange={handleChange}
            />
          </div>
        </div>

        <div className="f2" data-aos="fade-up">
          <h3>{text.form.f2.h1}</h3>

          <p className="headForm">{text.form.f2.p1}</p>

          {/* Музыка 1 */}
          <div className="inpBlock">
            <p>{text.form.f2.inp1}</p>

            <input
              type="text"
              id="mus1"
              value={formData.mus1}
              onChange={handleChange}
              required
            />
          </div>

          {/* Музыка 2 */}
          <div className="inpBlock">
            <p>{text.form.f2.inp2}</p>

            <input
              type="text"
              id="mus2"
              value={formData.mus2}
              onChange={handleChange}
              required
            />
          </div>
        </div>

        {/* Кнопка отправки */}
        <div data-aos="zoom-in" data-aos-delay="150">
          <Button
            className="btn greenText"
            id="send"
            text={isLoading ? text.messages.loading : text.form.btn}
            type="submit"
            disabled={!isFormValid || isLoading}
          />
        </div>

        {/* Сообщение об отправке */}
        {submitStatus && (
          <div
            role="status"
            aria-live="polite"
            className={`form-message ${
              submitStatus.type === "success"
                ? "form-message-success"
                : "form-message-error"
            }`}
          >
            {submitStatus.message}
          </div>
        )}
      </form>
    </div>
  );
};

export default RsvpForm;
