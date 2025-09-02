import { useState, useEffect } from "react";

export default function PageTitle() {
  const [name, setName] = useState("");

  useEffect(() => {
    if (name) {
      document.title = `Chào mừng ${name} đến với ứng dụng!`;
    } else {
      document.title = "Chào mừng bạn đến với ứng dụng!";
    }
  }, [name]);

  return (
    <div className="max-w-md mx-auto mt-10 p-6 bg-gray-100 rounded shadow text-center">
      <h2 className="text-xl font-bold mb-4">
        Chào mừng bạn đến với ứng dụng của chúng tôi!
      </h2>
      <input
        type="text"
        placeholder="Nhập tên của bạn..."
        value={name}
        onChange={(e) => setName(e.target.value)}
        className="w-full border rounded p-2"
      />
      <p className="mt-3 text-gray-600">
        Tiêu đề trang sẽ thay đổi dựa trên tên bạn nhập.
      </p>
    </div>
  );
}
