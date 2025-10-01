import { useState, useEffect, useRef } from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';
import 'swiper/css';
import gsap from 'gsap';
import './index.scss';

interface Event {
  title: string;
  description: string;
}

interface Period {
  label: string;
  number: number;
  events: Event[];
}

interface TimelineBlockProps {
  periods: Period[];
}

export default function TimelineBlock({ periods }: TimelineBlockProps) {
  const [activePeriod, setActivePeriod] = useState(0);
  const numberRef = useRef<HTMLDivElement>(null);
  const lineRef = useRef<SVGPolylineElement>(null);

  const radius = 100;
  const points = periods.length;

  // Анимация числа при смене периода
  useEffect(() => {
    if (numberRef.current) {
      gsap.fromTo(numberRef.current, { opacity: 0, y: -20 }, { opacity: 1, y: 0, duration: 0.5 });
    }
  }, [activePeriod]);

  // Анимация линии при загрузке
  useEffect(() => {
    if (lineRef.current) {
      const length = lineRef.current.getTotalLength();
      lineRef.current.style.strokeDasharray = `${length}`;
      lineRef.current.style.strokeDashoffset = `${length}`;
      gsap.to(lineRef.current, { strokeDashoffset: 0, duration: 1 });
    }
  }, []);

  // Расчет координат точек на окружности
  const coords = periods.map((_, index) => {
    const angle = (360 / points) * index - 90;
    const x = radius + radius * Math.cos((angle * Math.PI) / 180);
    const y = radius + radius * Math.sin((angle * Math.PI) / 180);
    return { x, y };
  });

  return (
    <div className="timelineBlock">
      <div className="circle">
        <svg width={radius * 2} height={radius * 2} className="lineSvg">
          <polyline
            ref={lineRef}
            points={coords.map(c => `${c.x},${c.y}`).join(' ')}
            fill="none"
            stroke="#ccc"
            strokeWidth={2}
          />
        </svg>

        {coords.map((c, index) => (
          <div
            key={index}
            className={`point ${activePeriod === index ? 'active' : ''}`}
            style={{ left: c.x - 15, top: c.y - 15 }}
            onClick={() => setActivePeriod(index)}
          >
            {index + 1}
          </div>
        ))}
      </div>

      <div className="number" ref={numberRef}>
        {periods[activePeriod].number}
      </div>

      <Swiper spaceBetween={20} slidesPerView={1}>
        {periods[activePeriod].events.map((event, idx) => (
          <SwiperSlide key={idx}>
            <div className="event">
              <h4>{event.title}</h4>
              <p>{event.description}</p>
            </div>
          </SwiperSlide>
        ))}
      </Swiper>
    </div>
  );
}

