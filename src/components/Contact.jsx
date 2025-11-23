import { useState } from "react";
import AnimatedTitle from "./AnimatedTitle";
import Button from "./Button";

const Contact = () => {
  const [showForm, setShowForm] = useState(false);
  const [result, setResult] = useState("");
  const [loading, setLoading] = useState(false);

  const handleButtonClick = () => {
    setShowForm(true);
  };

  const handleCloseModal = () => {
    setShowForm(false);
    setResult("");
  };

  const onSubmit = async (event) => {
    event.preventDefault();
    setLoading(true);
    setResult("Sending....");
    
    const formData = new FormData(event.target);
    formData.append("access_key", "595a6640-e288-4358-a8c7-2e53dc9edadd");

    const response = await fetch("https://api.web3forms.com/submit", {
      method: "POST",
      body: formData
    });

    const data = await response.json();

    if (data.success) {
      setResult("Form Submitted Successfully");
      setLoading(false);
      event.target.reset();
    } else {
      console.log("Error", data);
      setResult(data.message);
      setLoading(false);
    }
  };

  return (
    <div id="contact" className="my-20 min-h-96 w-screen  px-10">
      <div className="relative rounded-lg bg-black py-24 text-blue-50 sm:overflow-hidden">
        <div className="flex flex-col items-center text-center">
          <p className="mb-10 font-general text-[10px] uppercase">
            Thank You
          </p>

          <div className="hidden md:block w-full">
            <AnimatedTitle
              title="<b>Thank you for</b><br /> <b>reaching here</b>, <br /> to <b>contact me</b> click <br /> on the <b>button below</b>"
              className="special-font !md:text-[6.2rem] w-full font-zentry !text-5xl !font-black !leading-[.9]"
            />
          </div>

          <Button 
            title="contact us" 
            containerClass="mt-10 cursor-pointer"
            onClick={handleButtonClick}
          />
        </div>
      </div>

      {/* Modal */}
      {showForm && (
        <div 
          className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-50 backdrop-blur-sm"
          onClick={handleCloseModal}
        >
          <div 
            className="relative w-full max-w-xl mx-4 bg-gray-900 rounded-2xl border border-gray-700 p-8"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Form */}
            <form onSubmit={onSubmit} className="flex flex-col gap-6">
              <div className="flex flex-col gap-2">
                <label className="text-white text-sm font-medium">Full Name</label>
                <input
                  type="text"
                  name="name"
                  placeholder="Enter your full name"
                  className="w-full rounded-lg bg-gray-800 border border-gray-700 px-4 py-3 text-white placeholder-gray-400 focus:outline-none focus:border-blue-500"
                  required
                />
              </div>
              
              <div className="flex flex-col gap-2">
                <label className="text-white text-sm font-medium">Email Address</label>
                <input
                  type="email"
                  name="email"
                  placeholder="Enter your email address"
                  className="w-full rounded-lg bg-gray-800 border border-gray-700 px-4 py-3 text-white placeholder-gray-400 focus:outline-none focus:border-blue-500"
                  required
                />
              </div>
              
              <div className="flex flex-col gap-2">
                <label className="text-white text-sm font-medium">Message</label>
                <textarea
                  name="message"
                  placeholder="Enter your message"
                  rows="6"
                  className="w-full rounded-lg bg-gray-800 border border-gray-700 px-4 py-3 text-white placeholder-gray-400 focus:outline-none focus:border-blue-500 resize-none"
                  required
                />
              </div>
              
              {result && (
                <div className={`text-sm ${result.includes("Successfully") ? "text-green-400" : "text-red-400"}`}>
                  {result}
                </div>
              )}
              
              {/* Buttons */}
              <div className="flex gap-4 mt-2">
                <button
                  type="button"
                  onClick={handleCloseModal}
                  className="flex-1 rounded-lg bg-gray-800 border border-gray-700 px-4 py-3 text-white hover:bg-gray-700 transition-colors"
                  disabled={loading}
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="flex-1 rounded-lg bg-violet-50 px-4 py-3 text-black hover:bg-violet-100 transition-colors font-medium disabled:opacity-50 disabled:cursor-not-allowed"
                  disabled={loading}
                >
                  {loading ? "Sending..." : "Send"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default Contact;
