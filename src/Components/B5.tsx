import { useState, useEffect } from "react";

export default function Timer() {
  const [count, setCount] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCount((prev) => prev + 1);
    }, 1000);

    return () => {
      clearInterval(timer);
      console.log("Timer đã được dừng lại!");
    };
  }, []);

  return (
    <div className="p-6 text-center">
      <h2 className="text-xl font-bold mb-2">Bộ đếm thời gian</h2>
      <p className="text-lg">Giá trị: {count}</p>
    </div>
  );
}
