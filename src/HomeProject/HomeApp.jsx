import { Routes, Route} from "react-router-dom";
import Home from "./Home";
import HomeContext from "./HomeContext"

export const HomeApp = () => {
    return (
        <HomeContext>
            <Routes>
                 <Route path="/" element={<Home/>}/>
            </Routes>
        </HomeContext>
    )
}
export default HomeApp;