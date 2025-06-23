import React from 'react'

function Membership() {
  return (
    <>
        <div className="relative w-full px-4 sm:px-6 lg:px-20 py-10 mx-auto bg-black text-white ">
         <div className="relative z-10 max-w-3xl mx-auto flex w-full flex-col justify-center text-center items-center">
            <p className="w-full md:text-xl mb-4 max-w-2xl pt-6 "> 
                Ready to watch? Enter your email to create or restart your membership.
            </p>
            <form className="flex flex-col w-full justify-center sm:flex-row gap-3">
                <input type="text" placeholder="Email Address" 
                className="flex-1 px-4 py-3 rounded bg-zinc-950/50 text-white placeholder-gray-400 border border-gray-400"/>
                <button className="bg-red-600 hover:bg-red-700 px-4 py-2 rounded text-white text-xl font-semibold">Get Started →</button>
            </form>
        </div>
        </div>
    </>
  )
}

export default Membership