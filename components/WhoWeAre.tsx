import Image from "next/image";



export default function WhoWeAre() {
    return (
        <section className="w-full flex flex-col items-center justify-center px-3 py-5 mt-16 md:mt-40 font-barlow " >


            <div className="w-full h-fit max-w-350 flex  flex-col md:flex-row items-center justify-between gap-8 md:gap-16  mx-auto  ">

                <div className=" md:basis-[40%]  flex flex-col items-start gap-2 md:gap-4  " >
                    {/* <h4 className="text-[#0d6efd] text-xl md:text-2xl  " >Who We Are</h4> */}
                    <h2 className=" text-3xl md:text-[56px] font-semibold text-white  leading-[105%] " >Innovation Embedded in Academia</h2>
                    <p className=" text-xl  md:text-2xl font-normal text-[#96a0a7] mt-3 ">Roar Nigeria Hub is a community that provides professional support to
                        technology enabled start-ups, researchescls, entrepreneurs and SME&apos;S.</p>

                    <p className="text-xl  md:text-2xl font-normal text-[#96a0a7] " >The programs are designed to develop a next generation of innovations and
                        creators that will provide local technology based solution with a global prospective.</p>

                    <div className="flex w-fit items-start gap-10 " >
                        expert mentorship

                    </div>

                </div>

                <div className="bg-gray-800 w-full  md:basis-[50%] h-80 md:h-160 relative rounded-lg md:rounded-3xl overflow-hidden ">
                    <Image
                        src="/homepage/two.jpeg"
                        alt="image"
                        fill
                        className="object-center object-cover"
                    />


                </div>

            </div>

        </section>
    )
}