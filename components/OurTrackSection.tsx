import React from 'react'
function ReviewCard({ count, para, flag }: { count: string, para: string, flag: boolean }) {
    return (
        <div
            className={`flex items-center justify-center md:justify-start flex-row md:flex-col m-3.5 ${flag ? "md:border-l-2 md:border-r-2 md:border-gray-200" : ""
                }`}
        >
            <span className="bg-blue-100 text-lg md:text-2xl w-fit font-bold text-center text-universal rounded-full px-4 py-2">
                {count}
            </span>
            <p className="md:mt-8 my-3 font-sans max-w-[350px]">{para}</p>
        </div>
    )
}

export default function OurTrackSection() {
    return (

        <section id='stats' className='w-full mx-auto flex flex-col gap-5 text-center items-center scroll-mt-28'>
            <h1 className='text-4xl'>Our <span className='text-blue-500 font-bold'>Track Record</span></h1>
            <p className='text-lg'>The Numbers Behind <span className='text-blue-500'>Our Success</span></p>
            <div className='flex flex-wrap mt-12 mx-auto justify-center'>
                <ReviewCard count='10K+' para='Professionals trained for exceptional career success' flag={false} />

                <ReviewCard count='200+' para='Sessions delivered with unmatched learning excellence' flag={true} />

                <ReviewCard count='5K+' para='Active learners engaged in dynamic courses' flag={false} />
            </div>
        </section>

    )
}

