
import React, { useState, useEffect } from 'react';
import { TimeLeft } from '../types';

interface CountdownTimerProps {
  targetDate: Date;
}

const calculateTimeLeft = (targetDate: Date): TimeLeft => {
  const difference = +targetDate - +new Date();
  let timeLeft: TimeLeft = { days: 0, hours: 0, minutes: 0, seconds: 0 };

  if (difference > 0) {
    timeLeft = {
      days: Math.floor(difference / (1000 * 60 * 60 * 24)),
      hours: Math.floor((difference / (1000 * 60 * 60)) % 24),
      minutes: Math.floor((difference / 1000 / 60) % 60),
      seconds: Math.floor((difference / 1000) % 60),
    };
  }
  return timeLeft;
};

const TimeUnit: React.FC<{ value: number; label: string }> = ({ value, label }) => (
    <div className="flex flex-col items-center">
        <div className="text-3xl md:text-5xl font-bold text-amber-400 w-20 h-20 md:w-28 md:h-28 flex items-center justify-center bg-gray-800/50 rounded-lg shadow-inner">
            {String(value).padStart(2, '0')}
        </div>
        <span className="mt-2 text-sm md:text-base text-gray-400 uppercase tracking-wider">{label}</span>
    </div>
);


const CountdownTimer: React.FC<CountdownTimerProps> = ({ targetDate }) => {
  const [timeLeft, setTimeLeft] = useState<TimeLeft>(calculateTimeLeft(targetDate));

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft(calculateTimeLeft(targetDate));
    }, 1000);

    return () => clearInterval(timer);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [targetDate]);

  return (
    <div className="bg-gray-900 py-10 md:py-16">
        <div className="container mx-auto px-6 text-center">
            <h2 className="text-2xl md:text-3xl font-bold mb-2">As ofertas acabam em...</h2>
            <p className="text-gray-400 mb-8">Não perca a chance de renovar sua casa com os melhores preços!</p>
            <div className="flex justify-center items-center space-x-2 md:space-x-8">
                <TimeUnit value={timeLeft.days} label="Dias" />
                <span className="text-3xl md:text-5xl font-light text-gray-600 pb-8">:</span>
                <TimeUnit value={timeLeft.hours} label="Horas" />
                <span className="text-3xl md:text-5xl font-light text-gray-600 pb-8">:</span>
                <TimeUnit value={timeLeft.minutes} label="Minutos" />
                <span className="text-3xl md:text-5xl font-light text-gray-600 pb-8">:</span>
                <TimeUnit value={timeLeft.seconds} label="Segundos" />
            </div>
        </div>
    </div>
  );
};

export default CountdownTimer;
