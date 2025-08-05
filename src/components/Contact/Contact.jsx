import React, { useState } from 'react';

const Contact = () => {
  const [data, setData] = useState({ name: '', email: '', phone: '', message: '' });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    alert(`Namr: ${data.name}\nEmail: ${data.email}\nPhone: ${data.phone}\nMessage:\n${data.message}`);
    setData({ name: '', email: '', phone: '', message: '' });
  };

  return (
    <section id="contact" className=" pt-12 lg:pt-20 pb-8 px-4 sm:px-6 lg:px-20">
      <div className="max-w-screen-lg mx-auto">
        <h2 className="text-3xl sm:text-4xl font-bold text-center mb-6">
          Get in Touch<span className="text-primary">.</span>
        </h2>
        <form onSubmit={handleSubmit} className="card   p-6 sm:p-10">
          <div className="flex flex-col lg:flex-row gap-6">
            
            <div className="flex-1 flex flex-col gap-4">
              <label className="label">
                <span className="label-text text-xl text-orange-800 font-bold">Your Name</span>
              </label>
              <input
                type="text"
                name="name"
                value={data.name}
                onChange={handleChange}
                placeholder="Your Name"
                className="input input-bordered input-primary w-full"
                required
              />

              <label className="label">
                <span className="label-text text-xl text-orange-800 font-bold">Your Email</span>
              </label>
              <input
                type="email"
                name="email"
                value={data.email}
                onChange={handleChange}
                placeholder="email@example.com"
                className="input input-bordered input-primary w-full"
                required
              />

              <label className="label">
                <span className="label-text text-xl text-orange-800 font-bold">Phone Number</span>
              </label>
              <input
                type="tel"
                name="phone"
                value={data.phone}
                onChange={handleChange}
                placeholder="+880xxxxxxxxx"
                className="input input-bordered input-primary w-full"
                required
              />
            </div>

            
            <div className="flex-1 flex flex-col gap-4">
              <label className="label">
                <span className="label-text text-xl text-orange-800 font-bold">Your Message</span>
              </label>
              <textarea
                name="message"
                value={data.message}
                onChange={handleChange}
                placeholder="Write your message here..."
                className="textarea textarea-bordered textarea-primary h-32 resize-none"
                required
              />
            </div>
          </div>

        
          <div className="mt-6 text-center">
            <button
              type="submit"
              className="btn btn-primary px-8 rounded-full text-lg normal-case"
            >
              Submit
            </button>
          </div>
        </form>
      </div>
    </section>
  );
};
export default Contact;
