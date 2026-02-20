import { CCol, CRow } from "@coreui/react";
import contactImg from "../assets/contact.png";
import ButtonComponents from "./ButtonComponents";
import "./CssFile/homecontact.scss";
import { useContext } from "react";
import { HomeDataContext } from "./HomeContext";
import HomeContactFirstRow from "./HomeContactFirstRow";
import HomeContactSecondRow from "./HomeContactSecondRow";
import HomeContactThridRow from "./HomeContactThridRow";
import HomeContactForthRow from "./HomeContactForthRow";

const HomeContact = () => {
    const { input, handleInput, handleSubmit } = useContext(HomeDataContext);
    return (
        <section id="homeContactSec">
            <CRow>
                <CCol lg={6} md={6} sm={12}>
                    <div>
                        <img src={contactImg} alt="" />
                    </div>
                </CCol>

                <CCol lg={6} md={6} sm={12}>
                    <form onSubmit={handleSubmit}>
                        {/* Row 1 */}
                        <HomeContactFirstRow handleInput={handleInput} input={input}/>
                        {/* Row 2 */}
                         <HomeContactSecondRow handleInput={handleInput} input={input}/>
                        {/* Row 3 */}
                       <HomeContactThridRow handleInput={handleInput} input={input}/>
                        {/* Textarea full width */}
                        <HomeContactForthRow handleInput={handleInput} input={input}/>

                        <ButtonComponents
                            text="Make an Appointment"
                            type="submit"
                            className="text-white"
                            style={{
                                padding: "8px 25px",
                                borderRadius: "25px", marginTop: "20px",
                                backgroundColor: "var(--bgColor)"
                            }}
                        />
                    </form>
                </CCol>
            </CRow>
        </section>
    );
};

export default HomeContact;
