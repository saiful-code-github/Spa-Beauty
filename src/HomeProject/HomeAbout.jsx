import { CCol, CContainer, CRow } from "@coreui/react";
import aboutimg1 from '../assets/04_SPA_main (1).png';
import aboutimg2 from '../assets/04_SPA_main (3).png';
import { HomeAboutInfo } from "./HomeAboutInfo";
import './CssFile/homeabout.scss';
import ButtonComponents from "./ButtonComponents";
const HomeAbout = () => {
    return (
        <section id="aboutSec">
             <div className="img_box">
                 <img src={aboutimg1} alt="" className="img1" data-aos="fade-up" data-aos-easing="linear" data-aos-duration="1000"/>
                 <img src={aboutimg2} alt="" className="img2" data-aos="fade-down" data-aos-easing="linear" data-aos-duration="2000"/>
             </div>
             <CContainer>
                   <CRow>
                      <CCol lg={12} md={12} sm={12}>
                        {HomeAboutInfo.map((item, i)=>(
                          <div key={i} className="text_info" data-aos="flip-left" data-aos-easing="linear" data-aos-duration="1000">
                              <img src={item.img} alt=""/>
                               <h5>{item.headText}</h5>
                               <h2>{item.mainHeadText}</h2>
                               <p>{item.para}</p>
                               <ButtonComponents text="Read More" className="text-white uppercase" style={{backgroundColor: "var(--bgColor)", padding: "7px 24px", borderRadius: "50px",textTransfrom:"uppercase",fontFamily: "var(--lato)",marginTop: "20px"}}/>
                           </div>
                        ))}
                      </CCol>
                   </CRow>
             </CContainer>
        </section>

    )
}
export default HomeAbout;