import React from "react";

const skills = [
  { title: "Html", percent: 90 },
  { title: "Css", percent: 75 },
  { title: "JavaScript", percent: 80 },
  { title: "React", percent: 70 },
  { title: "Frontend", percent: 85 },
  { title: "Node.js", percent: 95 },
];

const About = () => {
  return (
    <section
      id="about"
      className="min-h-screen flex flex-col justify-center items-center text-white bg-fixed bg-center bg-cover px-6 py-16 sm:py-24"
      style={{ backgroundImage: "url('/assets/bg.jpg')" }}
    >
      {/* Title */}
      <h2 className="text-4xl  text-yellow-400 font-bold mb-6 text-center">About Me</h2>

      {/* Paragraph */}
      <p className="max-w-3xl text-center mb-12 text-lg leading-relaxed">
        My name is Jhon Arnold. I’m passionate about designing, developing, and creating meaningful digital experiences.
        I believe in constant growth and love taking on new challenges.
      </p>

      {/* Skills grid 3 per row, 2 rows */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-12 gap-y-8 max-w-4xl w-full">
        {skills.map((skill, idx) => (
          <div key={idx}>
            <div className="flex justify-between mb-1 font-semibold text-lg">
              <span>{skill.title}</span>
              <span>{skill.percent}%</span>
            </div>
            <div className="w-full h-3 bg-white bg-opacity-20 rounded-full overflow-hidden">
              <div
                className="h-full bg-yellow-400 rounded-full transition-all duration-500"
                style={{ width: `${skill.percent}% `}}
              ></div>
            </div>
          </div>
        ))}
      </div>

      
      
    </section>
  );
};

export default About;