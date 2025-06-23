import { useState } from "react";

const FaqAccordion = () => {
  const [openIndex, setOpenIndex] = useState(null);

  const toggle = (index) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  const Detail = [
    {
      question: "What is Netflix?",
      answer:
        "Netflix is a streaming service that offers a wide variety of award-winning TV shows, movies, anime, documentaries, and more on thousands of internet-connected devices.",
    },
    {
      question: "Where can I watch?",
      answer:
        "Watch anywhere, anytime. Sign in with your Netflix account to watch instantly on the web at netflix.com from your personal computer or on any internet-connected device that offers the Netflix app, including smart TVs, smartphones, tablets, streaming media players and game consoles.",
    },
    {
      question: "What can I watch on Netflix?",
      answer:
        "Netflix has an extensive library of feature films, documentaries, TV shows, anime, award-winning Netflix originals, and more. Watch as much as you want, anytime you want.",
    },
    {
      question: "Is Netflix good for kids?",
      answer:
        "The Netflix Kids experience is included in your membership to give parents control while kids enjoy family-friendly TV shows and movies in their own space.",
    },
  ];

  return (
    <>
      <div className="w-full px-4 sm:px-6 lg:px-21 py-6 bg-black text-white">
        <h2 className="text-xl md:text-2xl font-bold mb-4">
          Frequently Asked Questions
        </h2>

        <div className="space-y-3 text-base md:text-lg">
          {Detail.map((faq, index) => (
            <div key={index} className="overflow-hidden rounded-lg">
              <button
                onClick={() => toggle(index)}
                className="w-full flex justify-between items-center p-4 bg-zinc-800 hover:bg-zinc-700 font-semibold transition-colors duration-200"
              >
                {faq.question}
                <span className="text-3xl ml-4">
                  {openIndex === index ? "−" : "+"}
                </span>
              </button>

              {openIndex === index && (
                <div className="p-4 text-gray-300 bg-zinc-800 border-t border-zinc-700">
                  {faq.answer}
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </>
  );
};

export default FaqAccordion;
