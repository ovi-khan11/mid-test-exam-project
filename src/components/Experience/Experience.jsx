const Experience = () => {
  return (
    <div className="text-white flex flex-col lg:flex-row m-8 gap-12">
      {/* Experience Section */}
      <div className="flex-1">
        <h1 className="text-white text-4xl font-semibold mb-12">Experiences</h1>
        <div className="mb-13">
          <button className="border-3 border-orange-400 rounded mb-3 p-2 text-xl font-bold">
            2014-now
          </button>
          <h2 className="text-2xl font-bold text-white-900 my-2">Fulltime Freelancer</h2>
          <p className="text-xl font-bold text-gray-300">
            Lorem ipsum dolor sit amet consectetur adipisicing elit. Explicabo, sapiente odio debitis nesciunt cum quaerat?
          </p>
        </div>
        <div className="mb-13">
          <button className="border-3 border-orange-400 rounded mb-3 p-2 text-xl font-bold">
            2010-2014
          </button>
          <h2 className="text-2xl font-bold text-white-900 my-2">Creative Director at Studio</h2>
          <p className="text-xl font-bold text-gray-300">
            Lorem ipsum dolor, sit amet consectetur adipisicing elit. Id, pariatur dolore quasi odio tenetur sunt!
          </p>
        </div>
      </div>

      {/* Education Section */}
      <div className="flex-1">
        <h1 className="text-white mb-12 text-4xl font-semibold">Education</h1>
        <div className="mb-13">
          <button className="border-3 border-orange-400 rounded mb-3 p-2 text-xl font-bold">
            2014
          </button>
          <h2 className="text-2xl font-bold text-white-900 my-2">Specialise App design, Harvard University</h2>
          <p className="text-xl font-bold text-gray-300">
            Lorem ipsum dolor, sit amet consectetur adipisicing elit. Laboriosam perspiciatis assumenda maxime ducimus expedita.
          </p>
        </div>
        <div className="mb-13">
          <button className="border-3 border-orange-400 rounded mb-3 p-2 text-xl font-bold">
            2010
          </button>
          <h2 className="text-2xl font-bold text-white-900 my-2">Master of Design, University of California</h2>
          <p className="text-xl font-bold text-gray-300">
            Lorem ipsum dolor sit amet consectetur adipisicing elit. Ullam, reiciendis sit eligendi beatae est minus.
          </p>
        </div>
      </div>
    </div>
  );
};

export default Experience;
