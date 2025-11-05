import React from "react";
import styled, { keyframes } from "styled-components";
import { NavLink as Link } from "react-router-dom";
import { FaChevronDown } from "react-icons/fa";
import { useState } from "react";

const rotation = keyframes`
  from {transform: rotate(0deg);}
  to {transform: rotate(180deg);}
`;

const BurgerDropdownContent = styled.div`
  background-color: ${(props) => props.theme.colors.middlegrey};
`;

const StyledChevron = styled(FaChevronDown)`
  color: ${(props) => props.theme.colors.grey};
  margin: 20px 20px 0px 0px;
  display: inline-block;
  vertical-align: middle;
  width: 12px;
`;

const Label = styled.div`
  display: inline-block;
  padding: 20px 0px;
  margin: 0px;
  color: ${(props) => props.theme.colors.font1};
`;

const BurgerP = styled.p`
  margin: 0px;
  display: inline-block;
  padding: 0px 20px;
`;

const BurgerDropdownButton = styled(Link)`
  display: flex;
  justify-content: space-between;
  text-decoration: none;
  cursor: pointer;

  &:hover ${StyledChevron} {
    color: ${(props) => props.theme.colors.primary};
    animation: ${rotation} 0.2s linear;
    animation-fill-mode: forwards;
  }

  &.active ${Label} {
    color: ${(props) => props.theme.colors.primary};
  }

  &.active ${StyledChevron} {
    color: ${(props) => props.theme.colors.primary};
  }
`;

const BurgerDropdown = (props) => {
  const isActive = () => {
    return props.isActive();
  };

  const [showDropdown, setShowDropdown] = useState(false);

  const toggleShowDropdown = () => {
    setShowDropdown(showDropdown ? false : true);
  };

  return (
    <>
      <BurgerDropdownButton
        to=""
        isActive={isActive}
        onClick={toggleShowDropdown}
      >
        <Label>
          <BurgerP>{props.label}</BurgerP>
        </Label>
        <StyledChevron />
      </BurgerDropdownButton>
      {showDropdown && (
        <BurgerDropdownContent>{props.children}</BurgerDropdownContent>
      )}
    </>
  );
};

export default BurgerDropdown;
