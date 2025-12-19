
import { FaUser } from "react-icons/fa";
import { FaShoppingBag } from "react-icons/fa";
import { FaSearch } from "react-icons/fa";



 export  type Data={
   
    id: number;
    name: string;
    background:string;
    color_name: string;
    fleche_gauche: string;
    fleche_droite?: string;
    vague: string;
    juice: string;
    fruits: string;
    fruit_cut: string;
    tab_fruits: {
        id: number;
        fruit: string;
        name: string;
    }[];
}



const Datas : Data[]=[
 {
        id:1, 
        name:'orange',
        background:'box1',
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
            fruit:'/orange2.png',
            name:'ORANGE'
            },
              {
            id:2,
            fruit:'/plum2.png',
            name:'PLUM'
            },

                {
            id:3,
            fruit:'/kiwi2.png',
            name:'KIWI'
            },
                {
            id:4,
            fruit:'/fraise2.png',
            name:'FRAISE'
            },
        ]
},

{
        id:2, 
        name:'plum',
        background:'box2',
        color_name:"text-violet",
        fleche_gauche:'/fleche_left_plum.png',
        fleche_droite:'/fleche_right_plum.png',
        vague:'/vague.png',
        juice:'/juicePlum.png',
        fruits:'/plum.png',
        fruit_cut:'plum_cut.png',
         tab_fruits:[
            {
            id:1,
            fruit:'/orange2.png',
            name:'ORANGE'
            },
              {
            id:2,
            fruit:'/plum2.png',
            name:'PLUM'
            },

                {
            id:3,
            fruit:'/kiwi2.png',
            name:'KIWI'
            },
                {
            id:4,
            fruit:'/fraise2.png',
            name:'FRAISE'
            },
        ]
},

{
        id:3, 
        name:'kiwi',
        background:'box3',
        color_name:"text-violet",
        fleche_gauche:'/fleche_left_kiwi.png',
        fleche_droite:'/fleche_right_kiwi.png',
        vague:'/vague.png',
        juice:'/juiceKiwi.png',
        fruits:'/kiwi.png',
        fruit_cut:'kiwi_cut.png',
       tab_fruits:[
            {
            id:1,
            fruit:'/orange2.png',
            name:'ORANGE'
            },
              {
            id:2,
            fruit:'/plum2.png',
            name:'PLUM'
            },

                {
            id:3,
            fruit:'/kiwi2.png',
            name:'KIWI'
            },
                {
            id:4,
            fruit:'/fraise2.png',
            name:'FRAISE'
            },
        ]
},

{
        id:4, 
        name:'fraise',
        background:'box4',
        color_name:"text-fraise_button",
        fleche_gauche:'/fleche_left_fraise.png',
        fleche_droite:'/fleche_right_fraise.png',
        vague:'/vague.png',
        juice:'/juiceFraise.png',
        fruits:'/fraise.png',
        fruit_cut:'fraise_cut.png',
       tab_fruits:[
            {
            id:1,
            fruit:'/orange2.png',
            name:'ORANGE'
            },
              {
            id:2,
            fruit:'/plum2.png',
            name:'PLUM'
            },

                {
            id:3,
            fruit:'/kiwi2.png',
            name:'KIWI'
            },
                {
            id:4,
            fruit:'/fraise2.png',
            name:'FRAISE'
            },
        ]
}
]

export default Datas