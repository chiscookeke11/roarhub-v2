import Image from "next/image";
import Link from "next/link";
import { BsInstagram, BsLinkedin, BsTwitterX } from "react-icons/bs";



export default function Footer() {
    return (
        <footer className="w-full px-3 md:px-[2%] py-3 flex flex-col items-center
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

                    <a
                        href="mailto:roarhubnigeria@gmail.com"
                        target="_blank"
                        rel="noopener noreferrer"
                        className=" text-lg md:text-xl" >
                        roarhubnigeria@gmail.com
                    </a>

                    <a
                        href="https://wa.me/2348033164062"
                        target="_blank"
                        rel="noopener noreferrer"
                        className=" text-lg md:text-xl">
                        08033164062
                    </a>
                </div>


                <div className="flex flex-row items-start md:items-center gap-3 md:gap-5 ">

                    <a href="https://x.com/roarnigeriahub" target="_blank" referrerPolicy="no-referrer">
                        <BsTwitterX className=" size-6 md:size-5 " />
                    </a>

                    <a href="https://www.instagram.com/roarnigeriahub/" target="_blank" referrerPolicy="no-referrer">
                        <BsInstagram className=" size-6 md:size-5 " />
                    </a>

                    <a href="https://www.linkedin.com/in/roar-hub-nigeria-b36271410/" target="_blank" referrerPolicy="no-referrer">
                        <BsLinkedin className=" size-6 md:size-5 " />
                    </a>
                </div>


            </div>

        </footer>
    )
}