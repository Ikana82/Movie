import { useState } from "react";

const FaqAccordion = () => {
  const [openIndex, setOpenIndex] = useState(null);

  const toggle = (index) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  const Detail = [
    {
      question: "What is Netflix?",
      answer: "Netflix is a streaming service that offers a wide variety of award-winning TV shows, movies, anime, documentaries, and more on thousands of internet-connected devices.",
    },
    {
      question: "Where can I watch?",
      answer: "Watch anywhere, anytime. Sign in with your Netflix account to watch instantly on the web at netflix.com from your personal computer or on any internet-connected device that offers the Netflix app, including smart TVs, smartphones, tablets, streaming media players and game consoles.",
    },
    {
      question: "What can I watch on Netflix?",
      answer: "Netflix has an extensive library of feature films, documentaries, TV shows, anime, award-winning Netflix originals, and more. Watch as much as you want, anytime you want.",
    },
    {
      question: "Is Netflix good for kids?",
      answer: "The Netflix Kids experience is included in your membership to give parents control while kids enjoy family-friendly TV shows and movies in their own space.",
    },
  ];

  return (
    <>
    <div className="relative w-full px-4 sm:px-6 lg:px-21 py-10 mx-auto bg-black text-white">
          
        <div className="font-bold text-2xl py-6">
            Frequently Asked Questions
        </div>
        <div className="space-y-3 text-xl">
        {Detail.map((faq, index) => (
            <div key={index} className="overflow-hidden">
            <button
                onClick={() => toggle(index)}
                className="w-full flex text-left justify-between p-4 bg-zinc-800 hover:bg-zinc-700 font-semibold">
                {faq.question}
                <span className="text-3xl ml-4">
                {openIndex === index ? '−' : '+'}
                </span>
            </button>
            {openIndex === index && (
                <div className="p-4 text-l bg-zinc-800 border-t">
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
