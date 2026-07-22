import React from 'react'

export default function CatFrameWork() {
    return (
        <div id='cat' className='w-full max-w-[900px] mx-auto mt-20 scroll-mt-28'>
            <div className="text-center">
                <h2 className="text-2xl sm:text-4xl font-bold text-gray-900 leading-tight">
                    The {" "} <span className="text-blue-500 font-bold">CAT Framework</span>
                </h2>
                <p className="text-sm sm:text-lg text-gray-700 mt-3 m-auto">
                    Our Proven Approach to{" "}
                    <span className="text-blue-500 font-bold">Learning Excellence</span>
                </p>
            </div>
            <img 
            src="https://storage.googleapis.com/accredian-assets/Frontend_Assests/Images/Accredian-react-site-images/other/catV2.svg" 
            alt="Our Solutions" 
            className="w-full h-auto rounded-lg mt-10"/>
        </div>
    )
}
