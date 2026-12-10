import StartupsCarousel from "./StartupCarousel";
import Button from "./ui/Button";



export default function OurEcosystem() {
    return (
        <section className="w-full flex flex-col md:flex-row items-center justify-center px-3 py-5 gap-10   " >


            <div className="w-full max-w-3xl  flex flex-col items-start gap-5  " >
                <h4 className="text-[#0d6efd] text-xl md:text-2xl  " >Our Ecosystem</h4>
                <h2 className="  text-3xl md:text-[56px] font-semibold text-white  leading-[105%] " >
                    Meet Our Portfolio Startups</h2>

                <p className="w-[90%] text-xl  md:text-2xl font-normal text-[#96a0a7] mt-3 ">
                    From FinTech to AgriTech, we have nurtured a diverse range of technology-driven
                    ventures that are solving real-world problems across West Africa.</p>

                <p className="w-[90%] text-xl  md:text-2xl font-normal text-[#96a0a7] " >
                    Our comprehensive portfolio directory contains
                    detailed information about our graduated startups,
                    their founders, and their journey through the Roar Nigeria Hub.</p>

                <Button className="rounded-xl text-xl text-white font-medium! mt-3 " >
                    View Startup Directory (PDF)
                </Button>

            </div>


            <div className="w-full h-80 md:h-120  max-w-2xl bg-gray-400 flex flex-col items-center justify-center rounded-sm overflow-hidden " >
                <StartupsCarousel />
            </div>


        </section>
    )
}