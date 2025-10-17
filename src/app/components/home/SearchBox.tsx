"use client";
import React, { useState } from "react";
import { FiSearch } from "react-icons/fi";

const SearchBox = () => {
  const [username, setUsername] = useState("");
  const [isFocused, setIsFocused] = useState(false);

  const handleSearch = () => {
    if (!username.trim()) return;
    console.log("Searching for:", username);
  };

  const handleKeyPress = (event) => {
    if (event.key === "Enter") handleSearch();
  };

  return (
      <div className="w-full max-w-lg bg-white/90 backdrop-blur-md rounded-3xl shadow-[0_8px_30px_rgba(0,0,0,0.08)] p-10 border border-gray-100 hover:shadow-[0_8px_35px_rgba(0,0,0,0.12)] transition-all duration-500">
        
        {/* Title */}
        <h1 className="text-4xl font-extrabold text-[#1e3a8a] text-center tracking-tight">
          Search <span className="text-[#415F9D]">GitHub User</span>
        </h1>

        <p className="text-gray-600 text-center mt-3 mb-8 text-lg">
          Instantly find user profiles, followers, and repositories.
        </p>

        {/* Search Bar */}
        <div
          className={`relative w-full rounded-2xl bg-[#F3F4F6] border transition-all duration-300 ${
            isFocused
              ? "border-[#415F9D] shadow-[0_0_15px_rgba(65,95,157,0.25)]"
              : "border-gray-200"
          }`}
        >
          <input
            type="text"
            placeholder="Enter GitHub username (e.g. torvalds)"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            onKeyPress={handleKeyPress}
            onFocus={() => setIsFocused(true)}
            onBlur={() => setIsFocused(false)}
            className="w-full px-5 py-4 pr-16 bg-transparent placeholder-gray-400 text-gray-800 focus:outline-none text-lg"
          />

          <button
            onClick={handleSearch}
            disabled={!username.trim()}
            className={`absolute right-3 top-1/2 -translate-y-1/2 p-3 rounded-xl text-white transition-all duration-300 ${
              username.trim()
                ? "bg-[#415F9D] hover:bg-[#324c85] active:scale-95"
                : "bg-gray-400 cursor-not-allowed"
            }`}
          >
            <FiSearch size={22} />
          </button>
        </div>
      </div>
  );
};

export default SearchBox;
