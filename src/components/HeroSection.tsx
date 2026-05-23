import React from "react";

const HeroSection: React.FC = () => {
    
  const handleScroll = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    document.getElementById("authUser")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <header className="bg-white">
      <div className="max-w-7xl mx-auto px-4 py-16 sm:px-6 lg:px-8 text-center">
        <h1 className="text-4xl font-extrabold text-black sm:text-5xl md:text-6xl">
          <span className="block">Organize your work</span>
          <span className="block text-gray-500">anywhere, anytime.</span>
        </h1>
        <p className="mt-3 max-w-md mx-auto text-base text-gray-400 sm:text-lg md:mt-5 md:text-xl md:max-w-3xl">
          The simple, beautiful, and powerful way to manage your daily tasks and
          boost your productivity.
        </p>
        <div className="mt-5 max-w-md mx-auto sm:flex sm:justify-center md:mt-8">
          <button
            onClick={handleScroll as any}
            className="inline-flex items-center justify-center px-8 py-3 border border-transparent text-base font-medium rounded-md text-white bg-black hover:bg-gray-800 md:py-4 md:text-lg md:px-10 transition-colors duration-200 cursor-pointer"
          >
            Get started
          </button>
        </div>
      </div>
    </header>
  );
};

export default HeroSection;
