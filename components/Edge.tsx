import React from 'react'

export default function Edge() {
    return (
        <section id='accredianEdge' className='w-full max-w-[1000px] mx-auto mt-24 scroll-mt-28'>
            <div className="text-center mx-2">
                <h2 className="text-2xl sm:text-4xl font-bold text-gray-900 leading-tight">
                    The <span className="text-blue-500 font-bold">Accredian Edge</span>
                </h2>
                <p className="text-sm sm:text-lg text-gray-700 mt-3 m-auto">
                    Key Aspects of {" "}
                    <span className="text-blue-500 font-bold"> Our Strategic Training</span>
                </p>
            </div>
            <div className="w-full mb-8">
                {/* Mobile version (visible only on small screens) */}
                <div className="flex sm:hidden justify-center items-center">
                    <img
                        src="https://storage.googleapis.com/accredian-assets/Frontend_Assests/Images/Accredian-react-site-images/other/accredian-edge-usp-mobile.svg"
                        alt="Our Solutions"
                        className="w-full h-auto rounded-lg"
                    />
                </div>

                {/* Desktop version (hidden on small, visible on sm and larger) */}
                <div className="hidden sm:flex justify-center items-center">
                    <img
                        src="https://storage.googleapis.com/accredian-assets/Frontend_Assests/Images/Accredian-react-site-images/other/accredian-edge-usp-v3.svg"
                        alt="Our Solutions"
                        className="w-full h-auto rounded-lg"
                    />
                </div>
            </div>
        </section>
    )
}
