import React from "react";

function Sidebar({ children }) {
  return (
    <aside className="w-full md:w-72 p-4 bg-white border border-gray-100 rounded-xl">
      {children}
    </aside>
  );
}

export default Sidebar;
