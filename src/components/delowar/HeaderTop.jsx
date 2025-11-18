import { Link } from "react-router-dom"
import SingleProductDelowar from "../singleProductItemDesing/SingleProductDelowar"
import { useEffect, useState } from "react"
import moment from "moment/moment"
import { useQuery } from "@tanstack/react-query"
import axo from "../../assets/axios/Axios"
import { API_URL, IMAGE_URL } from "../../assets/api/Api"

const retrieveAllBanners = async () => {
    const response = await axo.get(`${API_URL}banners`);
    console.log("topBannerData", response)
    return response.data;
}

export default function HeaderTop({}){

    const { data: AllBanners } = useQuery({
        queryKey: ["AllBanners"],
        queryFn: retrieveAllBanners,
    });

    // console.log("topBannerData", AllBanners);

    const [headerData, SetheaderData] = useState({})
    const [DealOfTheDayCountDown, SetDealOfTheDayCountDown] = useState("")

    useEffect(() => {

        if(AllBanners && AllBanners.length > 0){

            const topBannerData = AllBanners?.find(ele => ele.banner_position === 'header_top')

            console.log("topBannerData", topBannerData);

            if(topBannerData?.end){
                SetheaderData(topBannerData)
                SetDealOfTheDayCountDown(moment(topBannerData?.end).diff(moment(), "seconds"))
            }

        }

    }, [AllBanners])

    



    useEffect(() => {

        const int  = setInterval(() => {

            if(DealOfTheDayCountDown){
            
                SetDealOfTheDayCountDown(DealOfTheDayCountDown - 1)

            }


        }, 1000)

    return () => clearInterval(int)


    }, [DealOfTheDayCountDown])

    const  ConvertSectoDay = (n) => {

        var day =parseInt( n / (24 * 3600));
    
        n = n % (24 * 3600);
        var hour = parseInt(n / 3600);
    
        n %= 3600;
        var minutes = n / 60;
    
        n %= 60;
        var seconds = n;
    
        return {
          day, minutes, hour, seconds
        }
    }

    const AddZero = (text) => {
        if(text < 1){
            return "00"
        }
        if(text.toString().length == 1){
          return "0"+text.toString()
        }else{
          return text
        }
    }

    const countArray = ConvertSectoDay(DealOfTheDayCountDown)

    return(
        <div
            style={{
                
                backgroundImage: "linear-gradient(to right, #fe0000, #db080c, #b90f11, #971313, #761413)",
                // height:50
            }}
        >

            <section className="relative top-0 left-0 right-0 w-full" style={{padding:'5px 0px'}} >
                <div className="max-w-screen-2xl container mx-auto px-2.5 lg:px-5 rounded w-full"   >


                    <div
                        className="grid grid-cols-10"
                    >
                        <div className="sm:col-span-5 md:col-span-1" >
                            <img 
                                // src="https://images.squarespace-cdn.com/content/v1/5761def9cd0f684cf3a74d73/1557888333080-SDF7CK0IHJCZ8NJDGSD2/BetterPowerLogo_Final.png"
                                src={IMAGE_URL+headerData?.image}
                                style={{height: 50}}
                            />
                        </div>

                        <div className="sm:hidden md:block" ></div>

                        {/* <div>
                            <img 
                                src="https://www.transparentpng.com/thumb/50-off/mD3qe9-50-off-clipart-photos.png"
                                style={{height: 50}}
                            />
                        </div> */}


                        <div className="sm:col-span-5 md:col-span-2" style={{display:'flex', flex:1, alignItems:'center', justifyContent:'center'}} >
                            <h1 style={{fontSize:20, color:"#fff"}} >{headerData?.title}</h1>
                        </div>

                        <div className="sm:hidden md:block" ></div>


                        <div
                            className="col-span-3 sm:col-span-5 md:col-span-3"
                        >
                            <div
                                style={{display:'flex',flexDirection:'row', gap:5 }}
                            >
                                <div
                                    style={{
                                        backgroundColor:'#fff',
                                        borderRadius:10,
                                        height:50,
                                        width:60,
                                        display: 'flex',
                                        alignItems: 'center',
                                        justifyContent: 'center',
                                        flexDirection:'column',
                                    }}
                                >
                                    <p style={{
                                        fontSize:24, 
                                        color:"#db080c",
                                        // lineHeight:23,
                                        fontWeight:"bold",
                                        textAlign:'center'

                                    }} >{AddZero(Math.ceil(countArray.day))}</p>
                                    <p
                                        style={{
                                            color:"#db080c",
                                            fontWeight:"bold",
                                            textAlign:'center',
                                            fontSize:12, 
                                        marginTop:-8}}
                                    >Day</p>
                                </div>
                                <div
                                    style={{
                                        backgroundColor:'#fff',
                                        borderRadius:10,
                                        height:50,
                                        width:60,
                                        display: 'flex',
                                        alignItems: 'center',
                                        justifyContent: 'center',
                                        flexDirection:'column',
                                    }}
                                >
                                    <p style={{
                                        fontSize:24, 
                                        color:"#db080c",
                                        // lineHeight:23,
                                        fontWeight:"bold",
                                        textAlign:'center'

                                    }} >{AddZero(Math.ceil(countArray.hour))}</p>
                                    <p
                                        style={{
                                            color:"#db080c",
                                            fontWeight:"bold",
                                            textAlign:'center',
                                            fontSize:12, 
                                        marginTop:-8}}
                                    >Hour</p>
                                </div>
                                <div
                                    style={{
                                        backgroundColor:'#fff',
                                        borderRadius:10,
                                        height:50,
                                        width:60,
                                        display: 'flex',
                                        alignItems: 'center',
                                        justifyContent: 'center',
                                        flexDirection:'column',
                                    }}
                                >
                                    <p style={{
                                        fontSize:24, 
                                        color:"#db080c",
                                        // lineHeight:23,
                                        fontWeight:"bold",
                                        textAlign:'center'

                                    }} >{AddZero(Math.ceil(countArray.minutes))}</p>
                                    <p
                                        style={{
                                            color:"#db080c",
                                            fontWeight:"bold",
                                            textAlign:'center',
                                            fontSize:12, 
                                        marginTop:-8}}
                                    >Min</p>
                                </div>
                                <div
                                    style={{
                                        backgroundColor:'#fff',
                                        borderRadius:10,
                                        height:50,
                                        width:60,
                                        display: 'flex',
                                        alignItems: 'center',
                                        justifyContent: 'center',
                                        flexDirection:'column',
                                    }}
                                >
                                    <p style={{
                                        fontSize:24, 
                                        color:"#db080c",
                                        // lineHeight:23,
                                        fontWeight:"bold",
                                        textAlign:'center'

                                    }} >{AddZero(Math.ceil(countArray.seconds))}</p>
                                    <p
                                        style={{
                                            color:"#db080c",
                                            fontWeight:"bold",
                                            textAlign:'center',
                                            fontSize:12, 
                                        marginTop:-8}}
                                    >Sec</p>
                                </div>
                            </div>
                        </div>


                        <div
                            className="col-span-2 sm:col-span-5 md:col-span-2"
                            onClick={() => {}}
                            style={{
                                marginLeft:10,
                                display:"flex",
                                alignItems:'center',
                                justifyContent:'center',
                                padding:'10px 20px',
                                color:"#000",
                                cursor:'pointer',
                                fontSize:16,
                                fontWeight:'600',
                                textAlign: 'center',
                                borderRadius:30,
                                color:'#fff',
                                // backgroundImage:"linear-gradient(to right, #dd4042, #e04c3d, #e25839, #e36335, #e46e32)",
                                backgroundImage: "linear-gradient(to bottom, #fe0000, #db080c, #b90f11, #971313, #761413)",

                            }}
                        >
                            {headerData?.button_title}
                        </div>
                    </div>

                    
                </div>
            </section>

        </div>
    )
}