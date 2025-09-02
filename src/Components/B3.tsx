import { useEffect } from "react";

export default function Welcome() {
  useEffect(() => {
    console.log("Component đã được render lần đầu!");
  }, []);

  return (
    <div className="p-6 text-center border rounded">
      <h1 className="text-2xl font-bold">
        Chào mừng bạn đến với ứng dụng của chúng tôi!
      </h1>
    </div>
  );
}
