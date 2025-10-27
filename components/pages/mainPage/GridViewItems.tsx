import Button from "@/components/shared/Button"
import { BiBasket } from "react-icons/bi";
import { FaArrowRightArrowLeft, FaRegCreditCard } from "react-icons/fa6";
import { PiNewspaperClipping } from "react-icons/pi";


const cardsArray = [
    {
        card:
            <>
                <Button className="bg-gray-100 p-3">
                    <FaRegCreditCard size={25} color="orange" />
                </Button>
                <p className="text-sm">خرید</p>
            </>
    },
    {
        card: <>
            <Button className="bg-gray-100 p-3">
                <BiBasket size={25} color="orange" />
            </Button>
            <p className="text-sm">فروش</p>
        </>
    },
    {
        card: <>
            <Button className="bg-gray-100 p-3">
                <FaArrowRightArrowLeft size={25} color="orange" />
            </Button>
            <p className="text-sm">تبدیل</p>
        </>
    },
     {
        card: <>
            <Button className="bg-gray-100 p-3">
                <PiNewspaperClipping size={25} color="orange" />
            </Button>
            <p className="text-sm">تراکنش ها</p>
        </>
    },
]

const GridViewItems = () => {
    return (
        <div className="grid grid-cols-3 gap-5">
            {cardsArray.map((item, index) => (
                <div key={index} className="flex flex-col items-center gap-3">
                    {item.card}
                </div>
            ))}
        </div>
    )
}

export default GridViewItems;