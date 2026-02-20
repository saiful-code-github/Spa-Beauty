import { CCol, CContainer, CRow } from "@coreui/react"
import './CssFile/hometeam.scss';
import { HomeTeamInfo } from "./HomeTeamInfo";
import { Link } from "react-router-dom";
import HomeTeamSlider from "./HomeTeamSlider";
import { HomeHeaderData } from "./HomeHeaderData";
const HomeTeam = () => {
    return (
        <section id="homeTeamSec">
             <CContainer>
                {HomeHeaderData.map((item, index)=>(
                    <div key={index}>
                       <h2>{item.title}</h2> 
                   <p>
                     {item.para}
                   </p>  
                    </div>
                ))}
                   <CRow id="desktop_view">
                    {HomeTeamInfo.map((item, index)=>{
                        const {img, name, profession, icons} = item;
                        const animations = ["zoom-in-up", "zoom-in", "zoom-in-down"];
                        const animationTime = [1000, 1500, 2000];
                        return (
                        <CCol lg={4} md={4} key={index}>
                            <div className="main_box" data-aos={animations[index]} data-aos-easing="linear" data-aos-duration={animationTime[index]}>
                                <img src={img} alt="" />
                                <div className="overlay">
                                    <h4>{name}</h4>
                                    <h6>{profession}</h6>
                                    <ul>
                                     {icons.map((icon,i)=>(
                                         <li key={i}>
                                             <Link to={icon.link}>{icon.icon}</Link>
                                         </li>
                                       ))}
                                    </ul>
                                </div>
                            </div>
                        </CCol>
                        )
                    })}
                   </CRow>
                     <HomeTeamSlider/>
             </CContainer>
        </section>
    )
}
export default HomeTeam;