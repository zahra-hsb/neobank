import GridViewItems from "@/components/pages/mainPage/GridViewItems";
import SliderSection from "@/components/pages/mainPage/SliderSection";
import VideoSection from "@/components/pages/mainPage/VideoSection";


export default function Home() {
  return (
    <div className="py-20">
      <SliderSection />
      <GridViewItems />
      <VideoSection />
    </div>
  );
}
