import { Link } from "react-router-dom"
import SingleProductDelowar from "../singleProductItemDesing/SingleProductDelowar"

export default function ProductListHeader({title, tabData, activeTab, OnPressTab }){
    return(
        <div
            style={{
                display: 'flex',
                flexDirection:'row',
                alignItems:'center',
                justifyContent:'space-between'
            }}
        >
            <div
                style={{
                    display: 'flex',
                    flexDirection:'row',
                    alignItems:'center',
                    flexWrap:'wrap',
                }}
            >
                <h1 style={{fontSize:20, fontWeight:'bold'}} >{title}</h1>
                {tabData ? 
                    <div
                        style={{
                            flex:1,
                            // width:"200px",
                            display: 'flex',
                            flexWrap:'wrap',
                            flexDirection:'row',
                            alignItems:'center',
                            marginLeft:20,
                            backgroundColor:'#f5f5f5',
                            borderRadius:10,
                            padding:'3px',
                            marginRight:10,
                        }}
                    >
                        {tabData.map((item, index) => 
                            <div
                                key={index}
                                onClick={() => OnPressTab(item)}
                                style={{
                                    padding:'8px 20px',
                                    color:activeTab == item?.id ? '#fff' : "#000",
                                    cursor:'pointer',
                                    fontSize:16,
                                    fontWeight:'600',
                                    borderRadius:10,
                                    backgroundImage: activeTab == item?.id ?  "linear-gradient(to right, #dd4042, #e04c3d, #e25839, #e36335, #e46e32)" : "none"

                                }}
                            >
                                {item?.name}
                            </div>
                        )}
                    </div>
                :
                    <h1 className="sm:hidden md:block" style={{fontSize:14, color:'#ddd', marginLeft:20}} >Don't miss out on this week's deals</h1>
                }

            </div>

            <Link>
                <h1 style={{fontSize:16, fontWeight:'bold', minWidth:100}} className="block" >View All {"->"}</h1>
            </Link>

        </div>
    )
}