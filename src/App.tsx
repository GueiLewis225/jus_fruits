import Datas from "./Data";
import { useParams } from "react-router-dom";
import "./index.css"
import * as THREE from "three";
import React, { useEffect, useRef } from "react";
import Juice from "./Juice";
import Test from "./Test";
function App() {


  return (
    <div className="scene overflow-hidden">
 <Juice/>
    </div>
  );
}


export default App;
