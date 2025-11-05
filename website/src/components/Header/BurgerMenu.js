import React, { useState, useEffect, useRef } from "react";
import styled from "styled-components";
import { useTranslation } from "react-i18next";
import FocusLock from "react-focus-lock";

import BurgerContainer from "../Navigation/BurgerMenu/BurgerContainer";
import BurgerButton from "../Navigation/BurgerMenu/BurgerButton";
import BurgerLink from "../Navigation/BurgerMenu/BurgerLink";
import LngChangerLine from "../LngChanger/LngChangerLine";

export const BurgerP = styled.p`
  margin: 0px;
  display: inline-block;
  padding: 0px 20px;
`;

const useOnClickOutside = (ref, handler) => {
  useEffect(() => {
    const listener = (event) => {
      if (!ref.current || ref.current.contains(event.target)) {
        return;
      }
      handler(event);
    };
    document.addEventListener("mousedown", listener);

    return () => {
      document.removeEventListener("mousedown", listener);
    };
  }, [ref, handler]);
};

const BurgerMenu = ({ className }) => {
  const [open, setOpen] = useState(false);
  const node = useRef();
  const { t } = useTranslation();

  useOnClickOutside(node, () => setOpen(false));

  const checkHomeActive = () => {
    const pathname = window.location.pathname;
    return pathname === "/";
  };

  return (
    <div className={className}>
      <div ref={node}>
        <FocusLock disabled={!open}>
          <BurgerButton open={open} setOpen={setOpen} />
          <BurgerContainer open={open} setOpen={setOpen}>
            <BurgerLink
              to="/"
              isActive={checkHomeActive}
              onClick={() => setOpen(false)}
            >
              <BurgerP>{t("menubar.home")}</BurgerP>
            </BurgerLink>
            <BurgerLink to="/projects" onClick={() => setOpen(false)}>
              <BurgerP>{t("menubar.projects")}</BurgerP>
            </BurgerLink>
            <BurgerLink to="/immobiliengolf" onClick={() => setOpen(false)}>
              <BurgerP>{t("menubar.immogolf")}</BurgerP>
            </BurgerLink>
            <BurgerLink to="/immobilienball" onClick={() => setOpen(false)}>
              <BurgerP>{t("menubar.immoball")}</BurgerP>
            </BurgerLink>
            <BurgerLink to="/donation" onClick={() => setOpen(false)}>
              <BurgerP>{t("menubar.donation")}</BurgerP>
            </BurgerLink>
            <BurgerLink to="/about" onClick={() => setOpen(false)}>
              <BurgerP>{t("menubar.ueberuns")}</BurgerP>
            </BurgerLink>
            <BurgerLink to="/contact" onClick={() => setOpen(false)}>
              <BurgerP>{t("menubar.contact")}</BurgerP>
            </BurgerLink>
            <LngChangerLine />
          </BurgerContainer>
        </FocusLock>
      </div>
    </div>
  );
};

export default BurgerMenu;
