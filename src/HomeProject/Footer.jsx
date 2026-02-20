import TopFooter from "./TopFooter";
import './CssFile/footer.scss';
import BottomFooter from "./BottomFooter";
import { useContext } from "react";
import { HomeDataContext } from "./HomeContext";
const Footer = () => {
    const {handleScroll, isScroll} = useContext(HomeDataContext);
    return (
        <footer id="footer">
             <TopFooter/>
             <BottomFooter/>
             <div>
                {isScroll && (
                    <button onClick={handleScroll} className="fixed bottom-[35px] right-[35px] w-[35px] h-[35px] cursor-pointer text-white" style={{background: "var(--bgColor)"}}><i className="bi bi-arrow-up"/></button>
                )}
             </div>
        </footer>
    )
}
export default Footer;