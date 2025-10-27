import { BiMenu } from "react-icons/bi";
import { RiNotificationLine } from "react-icons/ri";
import Button from "./Button";




export function Header() {
    return (
        <header className="w-full flex justify-between p-5 items-center border-b border-b-gray-300">
            <p className="font-bold">
                حساب درآمد ویژه
            </p>
            <div className="space-x-3">
                <Button className="bg-gray-50 relative">
                    <RiNotificationLine />
                    <span className="bg-orange-400 p-1 top-2 right-2 rounded-full absolute"></span>
                </Button>
                <Button className="bg-gray-50">
                    <BiMenu />
                </Button>
            </div>
        </header>
    )
}