"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { BsCashCoin, BsSafe2 } from "react-icons/bs";
import { HiHome } from "react-icons/hi";


const FixedBar = () => {
    const pathname = usePathname();
    return (
        <section className="w-full flex items-center fixed bottom-0 bg-white max-w-lvh">
            <Link className={`${pathname === "/" ? 'border-t-4 border-t-orange-400' : ''}  hover:bg-gray-100 duration-300 py-3 w-full flex items-center flex-col`} href={"/"}>
                <HiHome size={20} color={pathname === "/" ? "orange" : "gray"} />
                <p className={pathname === "/" ? 'text-orange-400' : 'text-gray-400'}>خانه</p>
            </Link>
            <Link className={`${pathname === "/fund" ? 'border-t-4 border-t-orange-400' : ''} hover:bg-gray-100 duration-300  py-3 w-full flex items-center flex-col`} href={"fund"}>
                <BsSafe2 color={pathname === "/fund" ? "orange" : "gray"} size={20} />
                <p className={pathname === "/fund" ? 'text-orange-400' : 'text-gray-400'}>صندوق‌ها</p>
            </Link>
            <Link className={`${pathname === "/invest" ? 'border-t-4 border-t-orange-400' : ''} hover:bg-gray-100 duration-300  py-3 w-full flex items-center flex-col`} href={"invest"}>
                <BsCashCoin size={20} color={pathname === "/invest" ? "orange" : "gray"} />
                <p className={pathname === "/invest" ? 'text-orange-400' : 'text-gray-400'}>سرمایه من</p>
            </Link>
        </section>
    )
}

export default FixedBar;