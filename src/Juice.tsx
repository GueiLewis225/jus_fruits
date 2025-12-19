import { FaSearch, FaShoppingBag, FaUser } from "react-icons/fa";
import Datas from "./Data";
import { Data } from "./Data";
import { color, div } from "three/tsl";
import { useEffect, useState } from "react";

const  Juice=()=> {
const [Datasfruit ,setData]=useState<Data[]>()



const DataTest={
        id:1, 
        name:'orange',
        color_name:"text-Orange",
        fleche_gauche:'/fleche_gauche.png',
        fleche_droite:'/fleche_droite.png',
        vague:'/vague.png',
        juice:'/juiceOrange.png',
        fruits:'/orange.png',
        fruit_cut:'orange_cut.png',
        tab_fruits:[
            {
            id:1,
            fruit:'/orange.png',
            name:'ORANGE'
            },
              {
            id:2,
            fruit:'/plum.png',
            name:'PLUM'
            },

                {
            id:3,
            fruit:'/kiwi.png',
            name:'PLUM'
            },
                {
            id:4,
            fruit:'/fraise.png',
            name:'PLUM'
            },
        ]
}

const handleclick=(id:number)=>{

  const tab=  Datas.filter(data => data.id===id)
  
  setData(tab)
}
 
  

useEffect(()=>{
    handleclick(2)
},[])

    return (<div   className="">
         {(Datasfruit && Datasfruit.length >0) &&  Datasfruit.map((data)=>(
   <div key={data.id} className={data.background}>
   
   <nav className="flex px-5 justify-between h-28  items-center ">
       <div className="flex items-center space-x-2">
           <img src="/Frame.png" alt="image" />
           <span className=" font-knewave  text-primary text-logo">pure <br /> juice</span>
       </div>
       <ul className="flex items-center space-x-5 font-semibold">
           <li>Home</li>
           <li>About</li>
           <li>Contact</li>
           <li className="flex items-center"><input type="text"  placeholder="Search"
            className="pl-2 outline-none py-1 rounded-full bg-[#FFF7BB]" /> <FaSearch className="relative right-7 "/> </li>
           <li> <FaUser/> </li>
           <li> <FaShoppingBag/> </li>
       </ul>

   </nav> 


    <div  className="  h-[83vh]  grid grid-cols-2  orverflow-hidden " >
           <img src={data.vague} alt="" className="absolute bottom-0 opacity-30  " />

    <div className="  " >
        <span className={`absolute font-inspiration text-6xl top-60  left-32 ${data.color_name} `} > {data.name} </span>
        <div className="relative  left-52 top-10  ">
        <img src={data.juice} alt="bouteille de jus de fruit"
         className= "object-cover object-center  absolute h-[450px] "  />
        </div>
  

     <img 
      src={data.fleche_gauche}
       alt="fleche de gauche "
       className= " absolute top-64 size-20 translate-y-11 translate-x-7 left-28 " />

 
     { data.fleche_droite && <img src={data.fleche_droite} alt="fleche de droite" 
     className=   "absolute bottom-32  -translate-y-1 scale-75 left-[366px]"   /> }
   <img src={data.fruits} alt="jus de fruit"
   
   className= {data.id===1 ? "absolute top-[30rem] left-24 h-44 " :  "absolute top-[28rem] left-28 h-52"}  />
   <img src={data.fruit_cut} alt="" className= {data.id ===2 ? "absolute bottom-52 left-80 scale-75" : "absolute bottom-44 left-64 scale-75 "}  />
    </div>




    <div className=" relative  place-content-center place-items-center px-5 space-y-5">
        
<h1 className="font-extrabold text-xl">Refresh Your Day with </h1> 
<div>
<span className="font-just text-7xl">Naturés Best Juices</span>
<img src="/vectorblack.png" alt="" />
</div>


<p className="w-10/12 ">Made with fresh, organic ingredients to fuel your body and nourish your soul. Taste the difference of pure, cold-pressed goodness.</p>
   
   <div className="flex   space-x-5">

{data.tab_fruits.length>0 &&
data.tab_fruits.map((tab,index)=>(
<div key={index}>
 <div
  onClick={()=>handleclick(tab.id)}
 className="border cursor-pointer hover:scale-90 transition-all bg-white/50 p-2  w-24 flex justify-center flex-col items-center rounded-xl"> 
            <div className="bg-white size-16 place-content-center rounded-xl">
                <img src={tab.fruit} alt="" className="object-cover object-center"  />
            </div>
                 <span className=" uppercase font-medium " > {tab.name} </span>
    </div>


</div> ))
}


    </div>
        <button className= {` w-44 py-2 rounded-full   block m-auto font-bold text-white cursor-pointer transition-all hover:scale-105 ${data.id ===1 ? "bg-gradient-to-tr from-orange_button1 to-orange_button2": data.id === 2 ? "bg-gradient-to-tr from-plum_button1 to-plum_button2" : data.id===3 ?  " bg-gradient-to-tr from-kiwi_button1 to-kiwi_button2" : " bg-fraise_button "}`} >Browse Our Juices</button>

    </div>
    
   </div>

</div> 
         )) 
}
     </div>   
)
}

export default Juice ;