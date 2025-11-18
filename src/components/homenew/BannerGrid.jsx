import { useQuery } from "@tanstack/react-query";
import { IMAGE_URL } from "../../assets/api/Api";
import axo from "../../assets/axios/Axios";

const retrieveAllBanners = async () => {
  const response = await axo.get(`${API_URL}banners`);
  console.log("topBannerData", response)
  return response.data;
}

const BannerGrid = ({
}) => {

  const { data: AllBanners } = useQuery({
    queryKey: ["AllBanners"],
    queryFn: retrieveAllBanners,
});

// let AllBanners = un

const bannerImages = (AllBanners || [])?.filter(ele => ele?.banner_position == 'banner_five')

  return (
    <section className="max-w-screen-2xl container mx-auto px-2.5 lg:px-5 w-full my-10">

        <div className="grid grid-cols-5 gap-4"> 
            {bannerImages.slice(0, 5).map((item, idx) => (
              <img 
              key={idx}
              className="shadow hover:shadow-lg hover:scale-[1.05] transition"
              style={{
                // aspectRatio: "1 / 1",
                backgroundSize:"cover"
              }}
                // src="https://dkn54n3f2em71.cloudfront.net/banner/1717938037956718958.jpeg"
                                                src={IMAGE_URL+item?.image}
                
              />
            ))}
        </div>

    </section>
  );
};

export default BannerGrid;
