import { useContext } from "react";
import Carousel from "react-multi-carousel";
import { AllCategorie } from "../../context/CategoriesContext";
import { IMAGE_URL } from "../../assets/api/Api";

const responsive = {
    superLargeDesktop: {
      // the naming can be any, depends on you.
      breakpoint: { max: 4000, min: 3000 },
      items: 12
    },
    desktop: {
      breakpoint: { max: 3000, min: 1024 },
      items: 8
    },
    tablet: {
      breakpoint: { max: 1024, min: 464 },
      items: 4
    },
    mobile: {
      breakpoint: { max: 464, min: 0 },
      items: 3
    }
  };

const HorizontalCats = () => {

    const categories = useContext(AllCategorie);

    return (
        <section className="relative top-0 left-0 right-0 w-full lg:pt-5">
            <div className="max-w-screen-2xl container mx-auto px-2.5 lg:px-5 rounded w-full"  >
                {/* <div style={{flexDirection:'row', display:'flex', overflowX:'scroll', margin:'20px 0px' }} >
                    {[1,1,1,1,1,1,11,1,1,1,1,1, 1,11].map(ele => 
                    <div style={{margin:'10px 10px 30px', minWidth:165, display:'flex', justifyContent:'center', alignItems:'center', flexDirection:'column'}} >
                        <img 
                            style={{
                                height:150, 
                                width:150,
                                borderRadius:100,
                                margin:"0px 0px 10px"
                            }}
                            src="https://images.pexels.com/photos/1536619/pexels-photo-1536619.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2"
                        />
                        <h4 style={{textAlign:'center', fontWeight:'bold'}} >Category Name</h4>
                        <h6 style={{textAlign:'center', color:'grey'}} >6 Products</h6>
                    </div>
                    )}
                </div> */}
                <h1 className="text-3xl text-center  mt-10 mb-3" >Explore Popular Categories</h1>
                <h1 className="text-1xl text-center mb-4 " >Find your preferred item in the highlighted product selection</h1>
                <div style={{margin:"20px 0px"}} >
                    <Carousel 
                        responsive={responsive}
                        infinite
                        autoPlay
                        draggable
                    >
                        {categories.map(ele => 
                            <div style={{display:'flex', justifyContent:'center', alignItems:'center', flexDirection:'column'}} >
                                <img 
                                    style={{
                                        height:150, 
                                        width:150,
                                        borderRadius:100,
                                        margin:"0px 0px 10px"
                                    }}
                                    // src="https://images.pexels.com/photos/1536619/pexels-photo-1536619.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2"
                                    src={`${IMAGE_URL}${ele.category_image}`}
                                />
                                <h4 style={{textAlign:'center', fontWeight:'bold'}} >{ele?.category_name}</h4>
                                {/* <h6 style={{textAlign:'center', color:'grey'}} >{ele?.products_count} Products</h6> */}
                            </div>
                        )}
                    </Carousel>
                </div>
            </div>
        </section>
    )
} 

export default HorizontalCats