import React from 'react'

function Trends() {
  return (
    <>
        <div className="relative w-full px-6 md:px-21 pb-6 md:py-7 bg-black text-white">
          
            <div className="font-bold text-2xl py-6">
                Trendding Now
            </div>

            <div className="overflow-x-auto">
            <div className="flex gap-16 justify-center md:justify-center">
              {/* Image 1 */}
              <div className="relative w-46 md:w-52">
                <img
                  src="https://i.pinimg.com/736x/4f/e5/c3/4fe5c3df6a3c79ac827ae47431618612.jpg" alt="Movie"
                  className="rounded-md w-full h-auto"/>
                  <span className="absolute bottom-6 -left-5 text-5xl sm:text-6xl md:text-7xl lg:text-9xl font-extrabold text-stroke-white">1</span>
              </div>

               {/* Image 2 */}
              <div className="relative w-46 md:w-52">
                <img
                  src="https://i.pinimg.com/736x/6c/f1/32/6cf13258d6fb9a65b72ada4aedc079b8.jpg" alt="Movie"
                  className="rounded-md w-full h-auto"/>
                  <span className="absolute bottom-6 -left-5 text-5xl sm:text-6xl md:text-7xl lg:text-9xl font-extrabold text-stroke-white">2</span>
              </div>

               {/* Image 3 */}
              <div className="relative w-46 md:w-52">
                <img
                  src="https://i.pinimg.com/736x/8a/0b/38/8a0b38f95e51f2891017862c1b16e102.jpg" alt="Movie"
                  className="rounded-md w-full h-auto"/>
                  <span className="absolute bottom-6 -left-5 text-5xl sm:text-6xl md:text-7xl lg:text-9xl font-extrabold text-stroke-white">3</span>
              </div>

              {/* Image 4 */}
              <div className="relative w-46 md:w-52">
                <img
                  src="https://i.pinimg.com/736x/69/37/84/693784cf707abab23ce8867686bbab6f.jpg" alt="Movie"
                  className="rounded-md w-full h-auto"/>
                  <span className="absolute bottom-6 -left-5 text-5xl sm:text-6xl md:text-7xl lg:text-9xl font-extrabold text-stroke-white">4</span>
              </div>

            </div>
          </div>

        </div>
        
    </>
    
    
  )
}

export default Trends