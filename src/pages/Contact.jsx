export default function Contact() {
  return (
    <div className="bg-[#F4F8FF] min-h-screen flex flex-col">

      <div className="max-w-7xl mx-auto w-full px-6 py-10 flex-1">

        <h2 className="text-4xl font-semibold text-[#101935] mb-6">
          Contact Us
        </h2>

        <form className="space-y-6">

          <div className="grid md:grid-cols-2 gap-6">
            <div>
              <label className="block mb-2 text-[#101935]">
                First Name
              </label>
              <input
                type="text"
                className="w-full bg-white border border-gray-300 rounded-md px-4 py-3 focus:outline-none focus:ring-2 focus:ring-[#2A4D9B]"
              />
            </div>

            <div>
              <label className="block mb-2 text-[#101935]">
                Last Name
              </label>
              <input
                type="text"
                className="w-full bg-white border border-gray-300 rounded-md px-4 py-3 focus:outline-none focus:ring-2 focus:ring-[#2A4D9B]"
              />
            </div>
          </div>

          <div>
            <label className="block mb-2 text-[#101935]">
              Email
            </label>
            <input
              type="email"
              className="w-full bg-white border border-gray-300 rounded-md px-4 py-3 focus:outline-none focus:ring-2 focus:ring-[#2A4D9B]"
            />
          </div>

          <div>
            <label className="block mb-2 text-[#101935]">
              Enquiry Type
            </label>
            <select
              className="w-full bg-white border border-gray-300 rounded-md px-4 py-3 focus:outline-none focus:ring-2 focus:ring-[#2A4D9B]"
            >
              <option>Select</option>
              <option>General</option>
              <option>Services</option>
              <option>Support</option>
            </select>
          </div>

          <div>
            <label className="block mb-2 text-[#101935]">
              Summary
            </label>
            <textarea
              rows="5"
              className="w-full bg-white border border-gray-300 rounded-md px-4 py-3 focus:outline-none focus:ring-2 focus:ring-[#2A4D9B]"
            />
          </div>

          <button
            type="submit"
            className="bg-[#2A4D9B] text-white px-6 py-3 rounded-md hover:bg-[#7EB6FF] transition"
          >
            Submit
          </button>

        </form>
      </div>

    </div>
  );
}
