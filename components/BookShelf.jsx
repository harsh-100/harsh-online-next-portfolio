import React from "react";

const BookShelf = () => {
  const books = [
    "The Secret (by Rhonda Byrne)",
    "The Autobiography of Benjamin Franklin",
    "Jab, Jab, Jab, Right Hook: How to Tell Your Story in a Noisy Social World (by Gary Vaynerchuk)",
    "Mindset: The New Psychology of Success (by Carol Dweck)",
    "The Greatest Salesman in the World (by Og Mandino)",
    "The Millionaire Next Door (by Thomas J. Stanley, William D. Danko)",
    "The Millionaire Fastlane: Crack the Code to Wealth and Live Rich for a Lifetime. (by MJ DeMarco)",
    "Business at the Speed of Thought: Using a Digital Nervous System (by Bill H. Gates)",
    "Think and Grow Rich (by Napoleon Hill)",
    "The Richest Man in Babylon (by George S. Clason)",
    "The Snowball: Warren Buffett and the Business of Life (by Alice Schroeder)",
    "The Science of Getting Rich: Attracting Financial Success through Creative Thought (by Wallace D. Wattles)",
    "Rich Dad, Poor Dad (by Robert T. Kiyosaki, Sharon L. Lechter)",
    "Reallionaire: Nine Steps to Becoming Rich from the Inside Out (by Farrah Gray, Fran Harris)",
    "The Parable Of The Pipeline: How Anyone Can Build A Pipeline Of Ongoing Residual Income In The New Economy (by Burke Hedges)",
  ];

  return (
    <div className="flex flex-col justify-center items-center mt-12 mb-20">
      <div className="text-center font-bold font-deca text-2xl text-indigo-500 dark:text-[#4cc9f0] mb-8">
        My Bookshelf
      </div>
      <div className="w-[90%] max-w-4xl mx-auto bg-white dark:bg-gray-800 rounded-lg shadow-xl p-8">
        <ul className="space-y-4">
          {books.map((book, index) => (
            <li key={index} className="flex items-start space-x-3 text-gray-700 dark:text-gray-300 hover:text-indigo-600 dark:hover:text-[#4cc9f0] transition-colors duration-200">
              <span className="text-indigo-500 dark:text-[#4cc9f0] mt-1">📚</span>
              <span className="text-lg">{book}</span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
};

export default BookShelf;
