import React from "react";

const reasons = [
  {
    title: "Enjoy on your TV",
    desc: "Watch on Smart TVs, Playstation, Xbox, Chromecast, Apple TV, Blu-ray players, and more.",
    icon: "https://images-wixmp-ed30a86b8c4ca887773594c2.wixmp.com/i/031a038a-5ca9-4b75-ae0e-bb955298419e/ddypgo8-7dbf8e48-4e1e-4d47-a8e5-a1f69a0b3ca8.png",
  },
  {
    title: "Download your shows to watch offline",
    desc: "Save your favorites easily and always have something to watch.",
    icon: "https://st3.depositphotos.com/20524830/34670/v/450/depositphotos_346708558-stock-illustration-download-icon-primitive-buttons-overcolor.jpg",
  },
  {
    title: "Watch everywhere",
    desc: "Stream unlimited movies and TV shows on your phone, tablet, laptop, and TV.",
    icon: "https://i.pinimg.com/736x/5d/ef/e5/5defe5d27c73df33218fc347a3661901.jpg",
  },
  {
    title: "Create profiles for kids",
    desc: "Send kids on adventures with their favorite characters in a space made just for them — free with your membership.",
    icon: "https://cdn-icons-png.flaticon.com/512/1312/1312514.png",
  },
];

const Reason = () => {
  return (
   <> 
    <div className="w-full px-4 sm:px-6 lg:px-20 py-10 bg-black text-white">
      <h2 className="font-bold text-xl md:text-2xl mb-8">More Reasons to Join</h2>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
        {reasons.map((item, index) => (
          <div
            key={index}
            className="relative bg-gradient-to-br from-[#1c1c3b] to-[#320e3b] p-6 rounded-xl h-full flex flex-col justify-between"
          >
            <div>
              <h3 className="text-lg md:text-xl font-bold mb-2">{item.title}</h3>
              <p className="text-sm text-gray-300 font-medium">{item.desc}</p>
            </div>

            {/* Icon bottom right */}
            <div className="mt-6 self-end">
              <img
                src={item.icon}
                alt="icon"
                className="w-12 h-12 object-contain"
              />
            </div>
          </div>
        ))}
      </div>
    </div>
   </> 
  );
};

export default Reason;
