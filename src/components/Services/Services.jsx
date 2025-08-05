const Services = () => {
  return (
    <div className="py-12 lg:py-20 px-4 sm:px-6 lg:px-20  text-white">
      <h2 className="text-2xl sm:text-3xl mb-3 text-center text-red-500 font-bold">
        My <span className="text-yellow-400">Services</span>
      </h2>
      <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-yellow-400 text-center mb-12">
        I'm Available For Hire
      </h1>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
        <div className="border-2 border-gray-600 p-6 lg:p-8 rounded-lg bg-gray-800 hover:bg-blue-700 transition">
          <h3 className="text-xl sm:text-2xl text-red-400 font-semibold mb-3 text-center">
            Web Design
          </h3>
          <p className="text-base sm:text-lg leading-relaxed">
            Lorem ipsum dolor sit amet consectetur adipisicing elit. Asperiores, accusamus facere fugit ullam facilis beatae nostrum ad quas rem necessitatibus!
          </p>
        </div>
        <div className="border-2 border-gray-600 p-6 lg:p-8 rounded-lg bg-gray-800 hover:bg-blue-700 transition">
          <h3 className="text-xl sm:text-2xl text-red-400 font-semibold mb-3 text-center">
            Web Development
          </h3>
          <p className="text-base sm:text-lg leading-relaxed">
            Lorem ipsum dolor sit amet consectetur adipisicing elit. Ipsam cum itaque odio eveniet libero dignissimos dolore omnis obcaecati vel architecto?
          </p>
        </div>
        <div className="border-2 border-gray-600 p-6 lg:p-8 rounded-lg bg-gray-800 hover:bg-blue-700 transition">
          <h3 className="text-xl sm:text-2xl text-red-400 font-semibold mb-3 text-center">
            Frontend Development
          </h3>
          <p className="text-base sm:text-lg leading-relaxed">
            Lorem ipsum dolor sit amet consectetur adipisicing elit. Libero esse vitae impedit voluptatem aspernatur laudantium.
          </p>
        </div>
      </div>
    </div>
  );
};
export default Services;
