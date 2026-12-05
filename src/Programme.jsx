import React, { useEffect, useRef, useState } from "react";
import "./Programme.css";
import WavyLineSVG from "./WavyLineSVG";

const Programme = ({text}) => {
  const pathRef = useRef(null); 
  const containerRef = useRef(null); 
  const [heartPos, setHeartPos] = useState({ top: 0, left: "50%" });

  useEffect(() => {
    const handleScroll = () => {
      if (!pathRef.current || !containerRef.current) return;

      const path = pathRef.current;
      const container = containerRef.current;

      const pathLength = path.getTotalLength();

      const rect = container.getBoundingClientRect();
      const windowHeight = window.innerHeight;

      let scrollProgress =
        (windowHeight - rect.top) / (windowHeight + rect.height);
      scrollProgress = Math.max(0, Math.min(1, scrollProgress)); 

      const currentLength = pathLength * scrollProgress;
      const point = path.getPointAtLength(currentLength);

      const svg = path.ownerSVGElement;
      const svgRect = svg.getBoundingClientRect();

      const scaleX = svgRect.width / svg.viewBox.baseVal.width;
      const scaleY = svgRect.height / svg.viewBox.baseVal.height;

      setHeartPos({
        top: `${point.y * scaleY}px`,
        left: `${point.x * scaleX}px`,
      });
    };

    window.addEventListener("scroll", handleScroll);
    handleScroll(); 

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <div className="timeline-wrapper">
      <div className="timeline-container" ref={containerRef}>
        {/* Слой с SVG */}
        <div className="svg-background">
          <WavyLineSVG ref={pathRef} />
        </div>

        {/* Сердечко */}
        <div
          className="heart"
          style={{ top: heartPos.top, left: heartPos.left }}
        >
          {/* Замените на красивую SVG иконку сердечка */}
          <svg width="24" height="24" viewBox="0 0 24 24" fill="#3a3a3a">
            <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
          </svg>
        </div>

        {/* Ваш текст (позиционируется поверх) */}
        <div className="progBlock">
          <div className="content-block right-align">
            <div className="progText">
              <h3>
                <span>8</span> {text.programme.days[0].date}
              </h3>
              <img src={`${import.meta.env.BASE_URL}bagage.webp`}  loading="lazy" alt="" />
            </div>
            <p>{text.programme.days[0].p1}</p>
          </div>

          <div className="content-block left-align">
            <img src={`${import.meta.env.BASE_URL}ring.webp`} loading="lazy" alt="" />
            <div className="progTextLeft">
              <h3>
                <span>9</span> {text.programme.days[1].date}
              </h3>
              <p>{text.programme.days[1].p1}</p>
            </div>
          </div>

          <div className="content-block right-align">
            <div className="progText">
              <h3>
                <span>10</span> {text.programme.days[2].date}
              </h3>
              <img src={`${import.meta.env.BASE_URL}champ.webp`} loading="lazy" alt="" />
            </div>
            <p>{text.programme.days[2].p1}</p>
          </div>
          <div className="content-block left-align">
            <img src={`${import.meta.env.BASE_URL}car.webp`} loading="lazy" alt="" />
            <div className="progTextLeft">
              <h3>
                <span>11</span> {text.programme.days[0].date}
              </h3>
              <p>{text.programme.days[3].p1}</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Programme;
