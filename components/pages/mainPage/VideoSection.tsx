"use client";

import { useState } from "react";

const VideoSection = () => {
    const [isShowError, setShowError] = useState(false)
    return (
        <section className="p-5 space-y-5 py-8">
            <p className="font-bold">ویدیو آموزشی</p>
            {isShowError ?
                <div className="w-full bg-gray-100 p-5 rounded-lg py-10">
                    خطایی رخ داد
                </div>
                :
                <video className="w-full" onError={() => setShowError(true)} width="320" height="240" controls>
                    <source src="movie.mp4" type="video/mp4" />
                    <source src="movie.ogg" type="video/ogg" />
                    Your browser does not support the video tag.
                </video>
            }
        </section>
    )
}

export default VideoSection;