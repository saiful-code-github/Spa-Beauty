import { CCol, CContainer, CRow } from "@coreui/react";
import { Link } from "react-router-dom";

const BottomFooter = () => {
    return (
        <div>
           <CContainer>
              <CRow>
                 <CCol lg={12} >
                      <div className="flex justify-center items-center text-center">
                          <p style={{fontSize: "16px",marginTop: "20px", fontWeight:"500", color:"gray"}}>
                            @ Copyright 2026 <Link style={{textDecoration:"none", color: "var(--bgColor)"}} to="TheMeies.com" > TheMeies.Com </Link> All Right Reserved
                            </p>  
                      </div>
                 </CCol>
              </CRow>
           </CContainer>
        </div>
    )
}
export default BottomFooter;