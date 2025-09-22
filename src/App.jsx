import React from "react";

export default function App() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100 p-4">
      <div className="max-w-md w-full bg-white shadow-md rounded-lg p-6 text-center">
        {/* Logo */}
        <div className="mb-4">
          <h1 className="text-2xl font-bold text-blue-600">MyBrand</h1>
        </div>

        {/* Hình minh họa */}
        <div className="mb-4">
          <img
            src="https://cdn-icons-png.flaticon.com/512/5968/5968764.png"
            alt="illustration"
            className="mx-auto w-40"
          />
        </div>

        {/* Nội dung */}
        <h2 className="text-xl font-semibold mb-2">
          Chào mừng đến với Landing Page
        </h2>
        <p className="text-gray-600 mb-4">
          Đây là trang demo được triển khai trên Netlify. Bạn có thể thay đổi
          nội dung này để phù hợp với dự án của mình.
        </p>

        {/* Nút CTA */}
        <button
          onClick={() => alert("Bạn đã bấm nút!")}
          className="w-full bg-blue-600 hover:bg-blue-700 text-white font-medium py-2 px-4 rounded-lg"
        >
          Bắt đầu ngay
        </button>
      </div>
    </div>
  );
}