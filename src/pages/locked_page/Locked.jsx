import React from "react";
import { FaLock } from "react-icons/fa";
const Locked = () => {
  return (
    <div className="min-h-screen flex items-center justify-center bg-black px-4">
      <div className="bg-slate-700 shadow-lg rounded-2xl p-8 max-w-md w-full text-center">
        <FaLock className="mx-auto text-red-500 mb-4" size={48} />

        <h2 className="text-2xl font-semibold text-white mb-2">
          Login Required
        </h2>

        <p className="text-gray-400">
          You need to be logged in to enter this page.
        </p>
      </div>
    </div>
  );
};

export default Locked;
