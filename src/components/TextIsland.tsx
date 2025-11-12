import { useEffect, useState } from "react";

export default function TextIsland() {
  const [time, setTime] = useState(0);
  useEffect(() => {
    let localTime = time;
    const interval = setInterval(() => {
      setTime(++localTime);
    }, 1000);
    return () => {
      clearInterval(interval);
    };
  });
  return <>this counter is not: {time}</>;
}
