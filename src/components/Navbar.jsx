import React from 'react';

const Navbar = ({search, setSearch}) => {
  return (
    <div className="flex justify-between items-center py-4 px-6 bg-white shadow-lg rounded-md mb-6">
      <h1 className="text-3xl font-bold text-gray-800 hover:text-blue-500 cursor-pointer transition duration-300">
        Notes App
      </h1>
      <input
        type="search"
        value={search}
        onChange={(e)=>setSearch(e.target.value)}
        placeholder="Search tasks..."
        className="border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-400 shadow-sm transition w-64 md:w-80"
      />
    </div>
  );
};

export default Navbar;
