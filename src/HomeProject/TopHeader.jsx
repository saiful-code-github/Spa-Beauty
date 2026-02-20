import React, { useContext } from 'react'
import {
  CCollapse,
  CContainer,
  CNavbar,
  CNavbarNav,
  CNavbarToggler,
  CNavItem,
} from '@coreui/react';
import logo from '../assets/logo.png';
import logo2 from '../assets/logo2.png';
import { NavLink } from 'react-router-dom';
import { HeaderInfo } from './HeaderInfo';
import { HomeDataContext } from './HomeContext';
export const TopHeader = () => {
    const {visible, setVisible, nav, handleToggle} =  useContext(HomeDataContext);
  return (
    <CNavbar expand="lg" className={` ${ nav ? "header_fixed" : ""}` } >
      <CContainer>
        <NavLink to="/" onClick={(e) => handleToggle(e, "headerSec")}>
            <img src={nav ? logo2 : logo} alt="" />
        </NavLink>
        <CNavbarToggler onClick={() => setVisible(!visible)} />
        <CCollapse className="navbar-collapse" visible={visible}>
          <CNavbarNav className="me-auto">
            {HeaderInfo.map((menu, index)=>(
            <CNavItem key={index}>
              <NavLink to="/" onClick={(e)=> handleToggle(e, menu.link)} className={({ isActive }) =>
               isActive ? "active" : ""
               }>
                {menu.text}
              </NavLink>
            </CNavItem>
            ))}
          </CNavbarNav>
        </CCollapse>
      </CContainer>
    </CNavbar>
  )
}
