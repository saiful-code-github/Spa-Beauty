import { CCol, CContainer, CRow } from "@coreui/react"
import { HomePropularInfo } from "./HomePropularInfo";
import ButtonComponents from "./ButtonComponents";
import './CssFile/homepopular.scss';
import { HomePopularHeadData } from "./HomePopularHeadData";
import HomePopularSlider from "./HomPopularSlider";
const HomePopular = () => {
  return (
    <section id="propularSec">
      <CContainer>
        {HomePopularHeadData.map((item, index) => (
          <div key={index} data-aos="flip-left" data-aos-easing="linear" data-aos-duration="1000">
            <h2>{item.title}</h2>
            <p>
               {item.para}
            </p>
          </div>
        ))}
        {/* desktop view */}
        <CRow id="desktop_view">
          {HomePropularInfo.map((item, index) => (
            <CCol lg={4} md={6} key={index}>
              <div className="main_box flex justify-center items-center flex-col" style={{ alignItems: "center" }} data-aos={item.animation} data-aos-easing="linear" data-aos-duration={item.animationTime}>
                <img src={item.img} alt="" />
                <div className="text_info">
                  <h4>{item.heading}</h4>
                  <p>{item.para}</p>
                  {item.btns.map((btn, i) => (
                    <ButtonComponents text={btn.text} type="submit" key={i} className="shadow-2xl text-white" style={{ padding: "7px 20px", borderRadius: "25px", backgroundColor: "var(--balck)" }} />
                  ))}
                </div>
              </div>
            </CCol>
          ))}
        </CRow>
         {/* mpbile view */}
         <HomePopularSlider/>
      </CContainer>
    </section>

  )
}
export default HomePopular;