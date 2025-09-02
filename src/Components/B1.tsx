import { useState } from "react";

export default function TextInputCheck() {
  const [value, setValue] = useState("");

  return (
    <div className="p-4">
      <input
        type="text"
        value={value}
        onChange={(e) => setValue(e.target.value)}
        placeholder="Nhập chuỗi..."
        className="border rounded p-2"
      />
      {value.length > 5 && (
        <p className="text-red-500 mt-2">
          Chuỗi nhập vào dài hơn 5 ký tự!
        </p>
      )}
    </div>
  );
}
