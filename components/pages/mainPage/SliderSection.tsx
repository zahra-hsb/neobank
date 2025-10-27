"use client"
import { Pagination } from "swiper/modules";
import { Swiper, SwiperSlide } from "swiper/react";
import 'swiper/css';
import 'swiper/css/pagination';
import { BsEye, BsEyeSlash } from "react-icons/bs";
import { IoReload } from "react-icons/io5";
import { useState } from "react";


const SliderSection = () => {
    const balance = 250000000;
    const profitPercent = 26;
    const [isShowBalance, setShowBalance] = useState(false);

    function handleReLoadBalance() {
        console.log("Balance has reloaded")
    }
    return (
        <section className="pr-6">
            <Swiper pagination={{
                clickable: true,
                renderBullet: (_, className) => {
                    return `<span class='${className}' style='width: 10px; height: 10px; display: block; 
                    border-radius: 50%;'></span>`
                },
            }} spaceBetween={20} modules={[Pagination]} slidesPerView={1.1} className="mySwiper py-10!">
                <SwiperSlide>
                    <div className="bg-green-900 w-full text-white rounded-xl p-5 flex flex-col items-center space-y-3">
                        <p className="text-sm">حساب درآمد ویژه</p>
                        <p>سود شمار و موثر سالانه {profitPercent} درصد</p>
                        <div className="flex items-center justify-between w-full">
                            <div className="flex items-center justify-center gap-2">
                                <button onClick={() => setShowBalance(prev => !prev)}>
                                    {isShowBalance ? <BsEye size={20} /> : <BsEyeSlash size={20} />}
                                </button>
                                <span>موجودی</span>
                            </div>
                            <div className="flex items-center gap-2">
                                <p>{isShowBalance ? balance.toLocaleString() : '*********'} ریال</p>
                                <button onClick={handleReLoadBalance}>
                                    <IoReload size={20} />
                                </button>
                            </div>
                        </div>
                    </div>
                </SwiperSlide>
                <SwiperSlide className="p-5 rounded-xl bg-gray-300 h-[132px]! "></SwiperSlide>
            </Swiper>
        </section>
    )
}

export default SliderSection;