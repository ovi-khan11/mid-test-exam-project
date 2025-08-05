const Review = () => {
  return (
    <div>
      {/* Title Section (mobile‑centered always) */}
      <div className="text-center px-4 lg:px-0">
        <h2 className="text-xl sm:text-2xl text-yellow-400 font-bold">
          Review
        </h2>
        <h1 className="text-2xl sm:text-3xl lg:text-4xl text-white font-bold">
          What They Says
        </h1>
      </div>

      {/* Cards Container */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-10 lg:gap-20 px-4 sm:px-6 lg:px-8 mt-10 lg:mt-12 text-white">
        <div className="border border-gray-400 p-5 sm:p-6 lg:p-7 rounded bg-orange-200 hover:bg-gray-400 transition-colors duration-300">
          <h1 className="text-blue-900 text-xl sm:text-2xl font-bold my-2 sm:my-3">
            Jhon.Pixar Studio
          </h1>
          <p className="text-black font-bold text-base sm:text-lg hover:text-white">
            Lorem ipsum dolor sit, amet consectetur adipisicing elit. Hic minus possimus
          </p>
        </div>
        <div className="border border-gray-400 p-5 sm:p-6 lg:p-7 rounded bg-orange-200 hover:bg-gray-400 transition-colors duration-300">
          <h1 className="text-blue-900 text-xl sm:text-2xl font-bold my-2 sm:my-3">
            Sarah.Microsoft
          </h1>
          <p className="text-black font-bold text-base sm:text-lg hover:text-white">
            Lorem ipsum dolor sit amet consectetur adipisicing elit. Debitis quod non quae
          </p>
        </div>
        <div className="border border-gray-400 p-5 sm:p-6 lg:p-7 rounded bg-orange-200 hover:bg-gray-400 transition-colors duration-300">
          <h1 className="text-blue-900 text-xl sm:text-2xl font-bold my-2 sm:my-3">
            Michael.Apple
          </h1>
          <p className="text-black font-bold text-base sm:text-lg hover:text-white">
            Lorem ipsum dolor sit amet consectetur adipisicing elit. Veritatis our..
          </p>
        </div>
      </div>
    </div>
  );
};

export default Review;
