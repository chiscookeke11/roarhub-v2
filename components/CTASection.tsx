import Button from "./ui/Button";



export default function CTASection() {
    return (
        <section className=" w-full max-w-xs md:max-w-280 flex flex-col items-center mx-auto bg-white border-[1.12px]
        border-[#000000]  rounded-[20px] py-14 md:py-28 px-2 md:px-4 text-black mt-10 md:mt-4 text-center gap-2
        " >
            <h2 className="  text-3xl md:text-[56px] font-semibold  leading-[105%] " >Ready to Build the Future?</h2>
            <p className="w-[90%] text-xl  md:text-2xl font-normal  mt-3 ">
                Join our next cohort of founders and turn your research into a global startup.</p>

            <Button
                className=" mt-8 md:mt-10 text-lg! md:text-xl! font-semibold! w-full max-w-[230px] " >
                Register
            </Button>
        </section>
    )
}