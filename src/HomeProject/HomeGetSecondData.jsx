import { Link } from "react-router-dom";
import { HomeGetInfo } from "./HomeGetInfo";

const HomeGetSecondData = () => {
    return (
        <div>
           {HomeGetInfo.map((item, index) => (
                <div className="flex" key={index}>
                    <div className="flex-grow-0">
                        <span>{item.icons}</span>
                    </div>
                    <div className="flex-shrink-0 me-2">
                        {item.links.map((icon, i) => (
                            <p key={i}>
                                <Link to={icon.link}>{icon.text}</Link>
                            </p>
                        ))}
                    </div>
                </div>
            ))
        }
        </div>
    )
}
export default HomeGetSecondData;