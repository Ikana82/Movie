import bgImage from '../assets/2.jpg'

const Nav = () => {
    return (
        <>
        <div className="relative w-full px-6 md:px-20 py-4 md:py-6 bg-black text-white font-poppins z-10">
            <div className="absolute inset-0 w-full h-full bg-cover bg-center z-0" 
                style={{backgroundImage: `url(${bgImage})`}}>
            </div>        
            <div className="relative z-10 flex justify-between items-center">
                <div>
                    <img src="https://upload.wikimedia.org/wikipedia/commons/7/7a/Logonetflix.png" alt="Netflix Logo"
                        className="h-8 md:h-10 object-contain"/>
                </div>
                <div className="flex items-center gap-2">
                    <select className="border bg-zinc-950/70 text-white py-2 px-3 rounded-md">
                        <option className="bg-white text-black" value="English">English</option>
                        <option className="bg-white text-black" value="Indonesia">Bahasa Indonesia</option>
                    </select>
                    <button className="bg-red-600 hover:bg-red-700 px-4 py-2 rounded text-white font-semibold">
                        Sign In
                    </button>
                </div>
                    
                </div>
                <div className="relative z-10 max-w-3xl mx-auto flex w-full py-30  flex-col justify-center text-center items-center">
                    <div className="text-6xl font-bold leading-15">
                        Unlimited movies, TV shows, and more
                    </div>
                    <div className="py-8 text-base md:text-xl font-bold">
                        Starts at IDR 54,000. Cancel anytime.
                    </div>
                    <p className="md:text-lg mb-4 max-w-l "> 
                        Ready to watch? Enter your email to create or restart your membership.
                    </p>
                    <form className="flex flex-col w-full max-w-xl justify-center sm:flex-row gap-3">
                        <input type="text" placeholder="Email Address" 
                        className="flex-1 px-4 py-3 rounded bg-zinc-950/50 text-white placeholder-gray-400 border border-gray-400"/>
                        <button className="bg-red-600 hover:bg-red-700 px-4 py-2 rounded text-white text-xl font-semibold">Get Started →</button>
                    </form>
                </div>
            </div>
        </>
    )
}

export default Nav