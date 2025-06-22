import React from 'react'

function Footer() {
  return (
    <>
    <footer className="bg-black text-gray-400 px-6 md:px-20 py-10 text-lg">
     
      <div className="mb-6">
        Questions? Call <a href="tel:0078033218275" className="underline text-white hover:text-gray-300">007-803-321-8275</a>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-2 py-6 text-sm">
        {[
          "FAQ",
          "Investor Relations",
          "Ways to Watch",
          "Corporate Information",
          "Only on Netflix",
          "Help Center",
          "Jobs",
          "Terms of Use",
          "Contact Us",
          "Account",
          "Redeem Gift Cards",
          "Privacy",
          "Speed Test",
          "Media Center",
          "Buy Gift Cards",
          "Cookie Preferences",
          "Legal Notices",
        ].map((text, link) => (
          <a href="#" key={link} className="hover:underline">{text}</a>
        ))}
      </div>

      {/* Language Selector */}
      <div className="py-6">
        <select className="border bg-zinc-950/70 text-white py-2 px-3 rounded-md">
            <option className="bg-white text-black" value="English">English</option>
            <option className="bg-white text-black" value="Indonesia">Bahasa Indonesia</option>
        </select>
      </div>

      {/* Lokasi */}
      <div className="py-2">Netflix Indonesia</div>

      {/* reCAPTCHA */}
      <div className="py-2 text-xs text-gray-500 max-w-lg leading-relaxed">
        This page is protected by Google reCAPTCHA to ensure you're not a bot. <a href="#" className="text-blue-500 underline">Learn more.</a>
      </div>
    </footer>
    </>
  )
}

export default Footer


