import "./App.css";
import "./Media.css";
import React, { useState, useEffect } from "react";
import AudioPlay from "./AudioPlay";
import Button from "./Button";
import Programme from "./Programme";
import Timer from "./Timer";
import RsvpForm from "./RsvpForm";

import AOS from "aos";
import "aos/dist/aos.css";

import { francText, engText, rusText } from "./assets/text";

export const translations = {
  fr: francText,
  en: engText,
  ru: rusText,
};

function App() {
  const [isOpened, setIsOpened] = useState(false);
  const [isVisible, setIsVisible] = useState(true);

  const [language, setLanguage] = useState("fr");

  const text = translations[language];

  const handleOpen = () => {
    setIsOpened(true);
    setTimeout(() => {
      setIsVisible(false);
    }, 1500);
  };

  useEffect(() => {
    if (isVisible) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "auto";

      AOS.init({
        duration: 1000,
        once: true,
        offset: 100,
        easing: "ease-out-cubic",
      });

      const t = setTimeout(() => AOS.refreshHard(), 200);
      return () => clearTimeout(t);
    }
  }, [isVisible]);

  const startDate = "20270909T120000Z";
  const endDate = "20270909T200000Z";

  const googleCalendarLink = `https://calendar.google.com/calendar/render?action=TEMPLATE&text=${encodeURIComponent(
    "Wedding Kevin & Veronica",
  )}&dates=${startDate}/${endDate}&location=${encodeURIComponent(
    "Oliveto Sul Lago, Via Cà Venturoli, 720, 40024 Castel San Pietro Terme, Italie",
  )}`;

  const googleMapsLink = `https://maps.app.goo.gl/jRZPYmkD89dLo1M56?g_st=it`;

  return (
    <>
      <div className="language-switch">
        <button
          className={language === "fr" ? "active" : ""}
          onClick={() => setLanguage("fr")}
        >
          FR
        </button>

        <button
          className={language === "en" ? "active" : ""}
          onClick={() => setLanguage("en")}
        >
          EN
        </button>

        <button
          className={language === "ru" ? "active" : ""}
          onClick={() => setLanguage("ru")}
        >
          RU
        </button>
      </div>
      <div className="app-wrapper">
        <div
          className={`site-content ${isVisible ? "blurred" : ""} ${language === "ru" ? "russian" : ""}`}
        >
          <div className="headerBlock" data-aos="fade-down">
            <header className="header">
              <h1 data-aos="fade-down" data-aos-delay="100">
                Kevin & Veronica
              </h1>
              <p data-aos="fade-down" data-aos-delay="200">
                09.09.2027
              </p>
            </header>
          </div>

          <div className="invitation padd" data-aos="fade-up">
            <div className="invText">
              <h3 data-aos="fade-right">{text.invitation.h1}</h3>
              <p data-aos="fade-right" data-aos-delay="100">
                {text.invitation.p1}
              </p>
              <p data-aos="fade-right" data-aos-delay="200">
                {text.invitation.p2}
              </p>
              <p data-aos="fade-right" data-aos-delay="300">
                {text.invitation.p3}
              </p>
              <div className="initial" data-aos="fade-up" data-aos-delay="400">
                <p>{text.invitation.p4}</p>
                <p>{text.invitation.p5}</p>
              </div>
            </div>
            <img
              src={`${import.meta.env.BASE_URL}heart.webp`}
              loading="lazy"
              alt="heart"
              data-aos="zoom-in"
              data-aos-delay="200"
            />
          </div>

          <div className="musicBlock padd" data-aos="fade-up">
            <div className="playBlock">
              <div className="playlist" data-aos="fade-right">
                <h3>THE FIRST TIME</h3>
                <p>Damiano David</p>
                <img src={`${import.meta.env.BASE_URL}parisMus.webp`} loading="lazy"/>
              </div>
              <div className="record" data-aos="zoom-in" data-aos-delay="150">
                <AudioPlay />
              </div>
            </div>

            <p data-aos="fade-up" data-aos-delay="200">
              {text.music}
            </p>
          </div>

          <div className="history">
            <div className="polarBlock" data-aos="zoom-in">
              <img className="coinT" src={`${import.meta.env.BASE_URL}coin.webp`} loading="lazy"/>
              <img src={`${import.meta.env.BASE_URL}polar.webp`} className="polar" loading="lazy" />
              <img className="coinB" src={`${import.meta.env.BASE_URL}coin.webp`} loading="lazy" alt="" />
            </div>
            <div className="textHistory" data-aos="fade-left">
              <h2>{text.history.h1 || "Love story"}</h2>
              <p data-aos="fade-left" data-aos-delay="100">
                {text.history.p1}
              </p>
            </div>
          </div>

          <div className="imgBlock" data-aos="fade-up" loading="lazy"></div>

          <div className="date padd" data-aos="fade-up">
            <h2>{text.date.h1}</h2>
            <p>{text.date.p}</p>
            <img src={`${import.meta.env.BASE_URL}calendar.webp`} loading="lazy" alt="" data-aos="zoom-in" />

            {/* Передаем href, target и rel */}
            <div data-aos="fade-up" data-aos-delay="150">
              <Button
                className="greenText btn"
                text={text.date.btn}
                href={googleCalendarLink}
                target="_blank"
                rel="noopener noreferrer"
              />
            </div>
          </div>

          <div className="place padd" data-aos="fade-up">
            {/* <div className="placeBlock"> */}
              <h2>{text.place.h1}</h2>
              <p className="p1">{text.place.p1[0]}</p>
              <p className="p2">{text.place.p1[1]}</p>
              <p className="p2">{text.place.p1[2]}</p>
              <p className="p2">{text.place.p1[3]}</p>
              <img src={`${import.meta.env.BASE_URL}place.webp`} loading="lazy" alt="" data-aos="zoom-in" />
              <div data-aos="fade-up" data-aos-delay="150">
                <Button
                  className="whiteText btn"
                  text={text.place.btn}
                  href={googleMapsLink}
                  target="_blank"
                  rel="noopener noreferrer"
                />
              {/* </div> */}
            </div>
          </div>

          <div className="programme padd" data-aos="fade-up">
            <h2>{text.programme.h1}</h2>
            <p>{text.programme.p1}</p>
            <div data-aos="fade-up" data-aos-delay="150">
              <Programme text={text} />
            </div>
          </div>

          <div data-aos="fade-up">
            <Timer text={text} />
          </div>

          <div className="cartPol padd" data-aos="fade-up">
            <img src={`${import.meta.env.BASE_URL}cartFleure.webp`} id="cardFleur" alt="" loading="lazy" />
            <img src={`${import.meta.env.BASE_URL}fleur.webp`} id="fleure" alt="" loading="lazy" />
            <img src={`${import.meta.env.BASE_URL}cartFlower.webp`} id="kv" alt="" loading="lazy" />
            <img src={`${import.meta.env.BASE_URL}pol1.webp`} id="pol1" alt="" loading="lazy" />
            <img src={`${import.meta.env.BASE_URL}pol2.webp`} id="pol2" alt="" loading="lazy" />
          </div>

          <div className="dressCode padd" data-aos="fade-up">
            <h2>{text.derssCode.h1}</h2>
            <p>{text.derssCode.p1}</p>
            <div className="color" data-aos="zoom-in" data-aos-delay="150">
              <div className="col1"></div>
              <div className="col2"></div>
              <div className="col3"></div>
              <div className="col4"></div>
              <div className="col5"></div>
            </div>
          </div>

          <div className="child padd" data-aos="fade-up">
            <p>{text.child}</p>
          </div>

          <RsvpForm text={text} />

          <footer data-aos="fade-up">
            <div className="footerName">KEVIN</div>
            <div className="logoBlock">
              <img src={`${import.meta.env.BASE_URL}logo.webp`} loading="lazy" alt="logoDiNucci" />
              <div>09.09.2027</div>
            </div>
            <div className="footerName">VERONICA</div>
          </footer>
        </div>

        {isVisible && (
          <div
            className={`cart ${isOpened ? "open-anim" : ""}`}
            onClick={handleOpen}
          ></div>
        )}
      </div>
    </>
  );
}

export default App;
