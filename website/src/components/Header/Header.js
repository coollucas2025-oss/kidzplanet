import React from "react";
import styled from "styled-components";
import { device } from "../Devices/Devices";
import NavLink from "../Navigation/NavMenu/NavLink";
import NavMenu from "./NavMenu";
import BurgerMenu from "./BurgerMenu";
import logo from "../../images/logo_blau_blank.png";

const HeaderContainer = styled.nav`
  height: 40px;
  display: flex;
  justify-content: space-between;
  padding: 10px 20px;
  z-index: 10;
  position: fixed;
  left: 0;
  right: 0;
  background-color: rgba(255, 255, 255, 0.7);

  @media ${device.mobileL} {
    background-color: rgba(255, 255, 255, 1);
    height: 60px;
  }
`;

const StyledBurgerMenu = styled(BurgerMenu)`
  display: none;
  @media ${device.mobileL} {
    display: block;
  }
`;

const StyledNavMenu = styled(NavMenu)`
  @media ${device.mobileL} {
    display: none;
  }
`;

const LogoContainer = styled.div`
  margin: 0px;
`;

const Logo = styled.img`
  height: 40px;
`;

const Header = () => {
  return (
    <HeaderContainer>
      <NavLink to="/">
        <LogoContainer>
          <Logo src={logo} alt="Logo" />
        </LogoContainer>
      </NavLink>
      <StyledBurgerMenu />
      <StyledNavMenu />
    </HeaderContainer>
  );
};

export default Header;
