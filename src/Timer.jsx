import React, { useState, useEffect } from "react";

const Timer = ({text}) => {
  const weddingDate = new Date(2027, 8, 9, 0, 0, 0).getTime();

  // Функция для расчета оставшегося времени
  const calculateTimeLeft = () => {
    const now = new Date().getTime();
    const difference = weddingDate - now;

    let timeLeft = {};

    if (difference > 0) {
      timeLeft = {
        days: Math.floor(difference / (1000 * 60 * 60 * 24)),
        hours: Math.floor((difference / (1000 * 60 * 60)) % 24),
        minutes: Math.floor((difference / 1000 / 60) % 60),
        seconds: Math.floor((difference / 1000) % 60),
      };
    } else {
      timeLeft = { days: 0, hours: 0, minutes: 0, seconds: 0 };
    }

    return timeLeft;
  };

  const [timeLeft, setTimeLeft] = useState(calculateTimeLeft());

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft(calculateTimeLeft());
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  const formatNumber = (num) => {
    return num < 10 ? `0${num}` : num;
  };

  return (
    <div className="time">
      <h3>{text.time.h1}</h3>
      <div className="timeBlock">
        {/* Дни */}
        <div className="block">
          <div className="count">{formatNumber(timeLeft.days)}</div>
          <div className="text">{text.time.day}</div>
        </div>
        
        {/* Часы */}
        <div className="block">
          <div className="count">{formatNumber(timeLeft.hours)}</div>
          <div className="text">{text.time.houre}</div>
        </div>
        
        {/* Минуты */}
        <div className="block">
          <div className="count">{formatNumber(timeLeft.minutes)}</div>
          <div className="text">{text.time.min}</div>
        </div>
      </div>
    </div>
  );
};

export default Timer;