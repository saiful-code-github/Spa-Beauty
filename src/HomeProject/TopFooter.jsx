import { CCol, CContainer, CRow } from "@coreui/react";
import footerlogo from '../assets/logo.png';
import { FooterInfo } from "./FooterInfo";
import { Link } from "react-router-dom";
import { FooterSocialInfo } from "./FooterSocialInfo";
import { useContext } from "react";
import { HomeDataContext } from "./HomeContext";
const TopFooter = () => {
   const {handleToggle} = useContext(HomeDataContext);
    return (
        <div className="top_footer">
           <CContainer>
                 <CRow>
                    <CCol lg={12}>
                         <div>
                          <Link to="/" onClick={(e)=> handleToggle(e, "headerSec")}>
                             <img src={footerlogo} alt="" className="flex justify-center mx-auto" style={{alignItems:"center"}}/>
                          </Link>
                            <ul>
                               {FooterInfo.map((menu, i)=>(
                                  <li key={i}>
                                      <Link to={menu.link} onClick={(e)=> handleToggle(e, menu.link)}>{menu.text}</Link>
                                  </li>
                               ))}
                            </ul>
                         </div>
                         {/* social icons */}
                         <ul className="menu">
                             {FooterSocialInfo.map((icon, i)=>(
                                <li key={i}>
                                    <Link to={icon.link}>{icon.icon}</Link>
                                </li>
                             ))}
                         </ul>
                    </CCol>
                 </CRow>
           </CContainer>
        </div>
    )
}
export default TopFooter;