import { ArrowRight } from "lucide-react";
import ProductCard from "./ProductCard";
import Carousel from "react-multi-carousel";
import { useContext, useEffect, useState } from "react";
import axo from "../../assets/axios/Axios";
import { API_URL } from "../../assets/api/Api";
import { AllSettings } from "../../context/SettingsContext";

const responsive = {
  superLargeDesktop: { breakpoint: { max: 4000, min: 3000 }, items: 8 },
  desktop: { breakpoint: { max: 3000, min: 1024 }, items: 6 },
  tablet: { breakpoint: { max: 1024, min: 464 }, items: 4 },
  mobile: { breakpoint: { max: 464, min: 0 }, items: 2 },
};

export default function FlashSale({ title, hideCountdown = false, url }) {
  const [data, setData] = useState([]);
  const [timeLeft, setTimeLeft] = useState({
    days: 0,
    hours: 0,
    minutes: 0,
    seconds: 0,
  });

  const settings = useContext(AllSettings);

  // Fetch flash sale products
  const LoadData = async () => {
    try {
      const res = await axo.get(`${API_URL}${url || "flashsale"}`);
      if (res?.data) setData(res.data);
    } catch (err) {
      console.error("Failed to load flash sale data:", err);
    }
  };

  useEffect(() => {
    LoadData();
  }, [url]);

  // Parse backend date "YYYY-MM-DD HH:mm:ss" safely
  const parseDate = (dateStr) => {
    if (!dateStr) return null;
    const [datePart, timePart] = dateStr.split(" ");
    if (!datePart || !timePart) return null;
    const [year, month, day] = datePart.split("-").map(Number);
    const [hour, minute, second] = timePart.split(":").map(Number);
    return new Date(year, month - 1, day, hour, minute, second);
  };

  // Calculate countdown
  const calculateTimeLeft = (targetDate) => {
    const now = new Date();
    let diff = targetDate - now;
    if (diff < 0) diff = 0; // past date shows 00

    return {
      days: Math.floor(diff / (1000 * 60 * 60 * 24)),
      hours: Math.floor((diff / (1000 * 60 * 60)) % 24),
      minutes: Math.floor((diff / 1000 / 60) % 60),
      seconds: Math.floor((diff / 1000) % 60),
    };
  };

  // Countdown effect
  useEffect(() => {
    const target = parseDate(settings?.flash_sale_date);
    if (!target) return;

    setTimeLeft(calculateTimeLeft(target)); // initial

    const timer = setInterval(() => {
      setTimeLeft(calculateTimeLeft(target));
    }, 1000);

    return () => clearInterval(timer);
  }, [settings?.flash_sale_date]);

  return (
    <section className="max-w-screen-2xl container mx-auto px-2.5 lg:px-5 w-full">
      <div className="bg-[#dedede] p-[15px] rounded-lg">
        {/* 🔥 Top Section */}
        <div className="flex items-center justify-between mb-6">
          {/* <h2 className="text-xl sm:text-2xl lg:text-3xl font-bold text-gray-900">
            {title || "🔥 Flash Sale"}
          </h2> */}
          <h1 class="text-4xl font-bold bg-gradient-to-r from-red-500 via-orange-400 to-purple-600 bg-clip-text text-transparent">
            {title || "🔥 Flash Sale"}
          </h1>

          {/* Countdown */}
          {!hideCountdown && (
            <div className="flex items-end space-x-3 sm:space-x-4">
              {timeLeft.days > 0 && (
                <div className="flex flex-col items-center">
                  <div className="bg-black text-white text-lg sm:text-xl lg:text-2xl font-bold px-3 py-2 rounded">
                    {String(timeLeft.days).padStart(2, "0")}
                  </div>
                  <span className="text-xs sm:text-sm text-gray-600 mt-1">
                    Days
                  </span>
                </div>
              )}
              <div className="flex flex-col items-center">
                <div className="bg-black text-white text-lg sm:text-xl lg:text-2xl font-bold px-3 py-2 rounded">
                  {String(timeLeft.hours).padStart(2, "0")}
                </div>
                <span className="text-xs sm:text-sm text-gray-600 mt-1">
                  Hours
                </span>
              </div>
              <div className="flex flex-col items-center">
                <div className="bg-black text-white text-lg sm:text-xl lg:text-2xl font-bold px-3 py-2 rounded">
                  {String(timeLeft.minutes).padStart(2, "0")}
                </div>
                <span className="text-xs sm:text-sm text-gray-600 mt-1">
                  Minutes
                </span>
              </div>
              <div className="flex flex-col items-center">
                <div className="bg-black text-white text-lg sm:text-xl lg:text-2xl font-bold px-3 py-2 rounded">
                  {String(timeLeft.seconds).padStart(2, "0")}
                </div>
                <span className="text-xs sm:text-sm text-gray-600 mt-1">
                  Seconds
                </span>
              </div>
            </div>
          )}

          {/* Right: Arrow Button */}
          <button className="bg-black text-white rounded-full p-3 hover:bg-[#ff0000] transition">
            <ArrowRight className="w-5 h-5" />
          </button>
        </div>

        {/* 🛒 Bottom Section: Products */}
        <Carousel responsive={responsive} infinite autoPlay draggable>
          {data.map((item, idx) => (
            <div className="mx-2" key={idx}>
              <ProductCard product={item} />
            </div>
          ))}
        </Carousel>
      </div>
    </section>
  );
}
