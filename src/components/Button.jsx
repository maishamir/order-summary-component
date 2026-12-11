import React from "react";

function Button() {
  return (
    <div className="flex flex-col gap-6 lg:gap-8">
      <button className="bg-blue-700 w-full tp3-black p-3 text-white rounded-xl cursor-pointer hover:bg-purple-500 transition duration-150 shadow-[0_20px_20px_rgba(56,32,255,0.19)] hover:shadow-[0_20px_20px_rgba(56,42,255,0.19)]">
        Proceed to Payment
      </button>
      <button className="tp3-black text-gray-600 cursor-pointer hover:text-blue-950 transition duration-150 ease-in-out ">Cancel Order</button>
    </div>
  );
}

export default Button;
