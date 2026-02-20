import { CCol, CContainer, CRow } from "@coreui/react";
import bannerLeft from '../assets/slideFlower.png';
import './CssFile/homebanner.scss';
import { Bannerinfo } from "./BannerInfo";
import ButtonComponents from "./ButtonComponents";
import bannerMainImg from '../assets/04_SPA_main.png';
const HomeBanner = () => {
    return (
        <section id="homeSec">
            <div className="sideImg">
                <img src={bannerLeft} alt="" className="firstImg" />
                <img src={bannerMainImg} alt="" className="secondImg" />
            </div>
            <CContainer>
                <CRow>
                    <CCol lg={6} md={6} sm={12}>
                        {Bannerinfo && Bannerinfo.map((item, index) => (
                            <div className="bannerInfo" key={index}>
                                <h5 className="animate__animated animate__zoomInLeft animate__delay-1s">{item.subHead}</h5>
                                <h1 className="animate__animated animate__zoomInRight animate__delay-2s">{item.heading}</h1>
                                <p className="animate__animated animate__backInDown animate__delay-3s">{item.para}</p>
                                {item.btns.map((btn, i) => (
                                    <div key={i} className="flex gap-3">
                                        <ButtonComponents
                                        to={btn.link}
                                        className=" me-3 animate__animated animate__backInUp animate__delay-4s"
                                        style={{
                                            textDecoration: "none",
                                            backgroundColor: btn.bgColor || transparent,
                                            color: btn.textColor || "#fff",
                                            border: btn.border || "none",
                                            padding: "8px 20px",
                                        }}
                                    >
                                        {btn.text}
                                    </ButtonComponents>
                                      {/* second button */}
                                      <ButtonComponents style={{width: "35px", height: "35px", borderRadius: "50px",backgroundColor: "rgb(251 241 241)", marginTop:"5px"}}>
                                           {<i className="bi bi-arrow-up " style={{color: "var(--bgColor)"}}/>}
                                      </ButtonComponents>
                                      {/* third buttons */}
                                      <ButtonComponents type="submit" to="/youtube" className="animate__animated animate__backInDown animate__delay-4s" text="Watch our story" style={{textDecoration: "none", color: "var(--balck)",marginTop: "10px"}}/>
                                    </div>
                                ))}
                            </div>
                        ))
                        }
                    </CCol>

                </CRow>
            </CContainer>
        </section>

    )
}
export default HomeBanner;