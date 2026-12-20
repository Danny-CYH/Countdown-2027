import { useEffect, useState } from "react";

const TARGET = new Date("2027-01-01T00:00:00+08:00").getTime();
// const TARGET = Date.now() + 8000; // development purpose

export function useCountdown() {
  // get current time
  const [currentTime, setCurrentTime] = useState(() => Date.now());

  // countdown for every 1 second
  useEffect(() => {
    const timerId = setInterval(() => setCurrentTime(Date.now()), 1000);
    return () => clearInterval(timerId);
  }, []);

  // format time
  const diff = Math.max(0, TARGET - currentTime);
  const days = Math.floor(diff / 86400000);
  const hours = Math.floor((diff % 86400000) / 3600000);
  const minutes = Math.floor((diff % 3600000) / 60000);
  const seconds = Math.floor((diff % 60000) / 1000);

  // check if the countdown is ended
  const ended = days === 0 && hours === 0 && minutes === 0 && seconds === 0;

  // time converter for 2 digit
  const formatTwoDigits = (num) => String(num).padStart(2, "0");

  const countdownItems = [
    { value: days, unit: "天", twoDigits: false },
    { value: hours, unit: "时", twoDigits: true },
    { value: minutes, unit: "分", twoDigits: true },
    { value: seconds, unit: "秒", twoDigits: true },
  ];

  return {
    days,
    hours,
    minutes,
    seconds,
    ended,
    countdownItems,
    formatTwoDigits,
  };
}
