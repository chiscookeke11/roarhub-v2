import Image from "next/image";
import Link from "next/link";
import { BsInstagram, BsLinkedin, BsTwitterX } from "react-icons/bs";



export default function Footer() {
    return (
        <footer className="w-full px-3 md:px-[2%] py-3 flex flex-col items-center gap-7
          bg-[#080e13b8] mt-5 md:mt-30 font-barlow text-white  " >


            <div className="w-full flex flex-col md:flex-row items-start md:items-center gap-7 md:gap-10 justify-between" >
                <Link href={"/"} >
                    <Image
                        src="/logo/roar-logo-white.png"
                        width={500}
                        height={500}
                        alt="logo"
                        className="w-20 md:w-24.25"
                    />
                </Link>


                <div className="flex flex-row items-start md:items-center gap-3 md:gap-8" >

                    <a href="#" className=" text-lg md:text-xl" >
                        roarhubnigeria@gmail.com
                    </a>

                    <a href="#" className=" text-lg md:text-xl">
                        08033164062
                    </a>
                </div>


                <div className="flex flex-row items-start md:items-center gap-3 md:gap-5 ">

                    <a href="#">
                        <BsTwitterX className=" md:size-5 " />
                    </a>

                    <a href="#">
                        <BsInstagram className=" md:size-5 " />
                    </a>

                    <a href="#">
                        <BsLinkedin className=" md:size-5 " />
                    </a>
                </div>


            </div>

            <hr className="w-full border border-white/20 h-0  " />

            <small className="text-base font-normal opacity-80 " >
                © {new Date().getFullYear()}
                {" "}
                ROAR HUB NIGERIA. Designed for the future.</small>


        </footer>
    )
}