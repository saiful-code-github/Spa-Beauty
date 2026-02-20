import { CCol, CContainer, CRow } from "@coreui/react"
import './CssFile/homeget.scss';
import { useContext } from "react";
import { HomeDataContext } from "./HomeContext";
import { HomeGetHeadInfo } from "./HomeGetHeadInfo";
import HomeGetSecondData from "./HomeGetSecondData";
import HomeGetLastData from "./HomeGetLastData";
const HomeGetTouch = () => {
    const { newInput, handleNewChange, handleNewSubmit } = useContext(HomeDataContext);
    return (
        <section id="getSec">
            <CContainer>
                {HomeGetHeadInfo.map((item, index) => (
                    <div key={index} data-aos="zoom-in-down" data-aos-easing="linear" data-aos-duration="1000">
                        <h2>{item.title}</h2>
                        <p className="para">
                           {item.para}
                        </p>
                    </div>
                ))}
                <CRow>
                    <CCol lg={5} md={6} sm={12} style={{ paddingLeft: "120px" }} data-aos="zoom-in-up" data-aos-easing="linear" data-aos-duration="1000">
                        <HomeGetSecondData/>
                    </CCol>
                    <CCol lg={7} md={6} sm={12} data-aos="zoom-in-down" data-aos-easing="linear" data-aos-duration="2000">
                        <HomeGetLastData handleNewSubmit={handleNewSubmit} handleNewChange={handleNewChange} newInput={newInput}/>
                    </CCol>
                </CRow>
            </CContainer>
        </section>

    )
}
export default HomeGetTouch;