import { useContext } from "react";
import { TTTContext } from "./TiKTakTeoContext";
import TikTakTeoData from "./TikTakTeoData";

const TikTakTeo = () => {
    const {square, isTurn, winner, handleClick, handleReset, combination} = useContext(TTTContext);
    return (
        <div className="max-w-3xl mx-auto flex flex-col justify-center items-center mt-9" style={{alignItems:"center"}}>
              <h4 className="bg-linear-to-r text-5xl font-bold relative to-blue-800 from-sky-600 via-sky-500" style={{WebkitTextFillColor: "transparent", WebkitBackgroundClip: "text",fontSize: "38px",fontWeight: "700"}}>TiKTakTeo App</h4>
              <span className="bg-linear-to-r text-5xl font-bold relative to-blue-800 from-sky-600 via-sky-500" style={{width: "280px",height: "3px"}}></span>
              <TikTakTeoData square={square} isTurn={isTurn} winner={winner} handleClick={handleClick} handleReset={handleReset} combination={combination}/>
        </div>
    )
}
export default TikTakTeo;