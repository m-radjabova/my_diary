import Lottie from "lottie-react";
import loadingAnimation from "../assets /loading.json";
import DecorativeSymbols, { type DecorativeSymbolItem } from "./DecorativeSymbols";

const loadingSymbols: DecorativeSymbolItem[] = [
  { emoji: "✦", x: "10%", y: "16%", delay: "0.5s", size: 14, opacity: 0.35 },
  { emoji: "♥", x: "82%", y: "18%", delay: "1s", size: 13, opacity: 0.38 },
  { emoji: "◇", x: "18%", y: "84%", delay: "0.8s", size: 16, opacity: 0.3 },
  { emoji: "✧", x: "88%", y: "78%", delay: "1.2s", size: 14, opacity: 0.35 },
];

function IsLoading() {
  
  return (
    <div className="theme-page relative min-h-screen overflow-hidden">
      <DecorativeSymbols items={loadingSymbols} />
      
      <div className="relative flex min-h-screen items-center justify-center px-4">
        <div className=" flex w-full max-w-sm flex-col items-center ">
          <div className="relative mb-3 flex h-52 w-52 items-center justify-center">
            <Lottie animationData={loadingAnimation} loop autoplay  />
          </div>
        </div>
      </div>
    </div>
  );
}

export default IsLoading;
