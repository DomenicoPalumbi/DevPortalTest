import React, { useState } from "react";
import styled, { keyframes, css } from "styled-components";
import { Link } from "react-router-dom";
import { FiHome, FiMail, FiGrid, FiUser } from "react-icons/fi";

const Nav = styled.nav`
  top: 0;
  left: 100px; // larghezza della sidebar
  right: 280px; // larghezza chatbot
  height: 80px;
  width: 100%;
  z-index: 100;
  padding: 1.2rem 2rem;
  display: flex;
  justify-content: space-between;
  align-items: center;
  background: #0f0f23;
  box-shadow: 0 0 20px #00ffe7;
  font-family: "Segoe UI", Tahoma, Geneva, Verdana, sans-serif;
`;


const LogoWrapper = styled.div`
  display: flex;
  align-items: center;
  gap: 0.75rem;
  cursor: pointer;
`;

const LogoImg = styled.img`
  height: 42px;
  width: auto;
  transition: transform 0.3s ease;
  &:hover {
    transform: scale(1.05);
  }
`;

const LogoText = styled.h1`
  font-size: 1.7rem;
  font-weight: 900;
  color: white;
`;


const Hamburger = styled.div<{ open: boolean }>`
  display: none;
  flex-direction: column;
  gap: 5px;
  cursor: pointer;
  z-index: 30;

  span {
    height: 3px;
    width: 25px;
    background: white;
    border-radius: 2px;
    transition: all 0.4s ease;
  }

  ${({ open }) =>
    open &&
    css`
      span:nth-child(1) {
        transform: rotate(45deg);
        background: #ff00c8;
      }
      span:nth-child(2) {
        opacity: 0;
      }
      span:nth-child(3) {
        transform: rotate(-45deg);
        background: #00ff88;
      }
    `}

  @media (max-width: 768px) {
    display: flex;
  }
`;

const NavLinks = styled.ul<{ open: boolean }>`
  display: flex;
  list-style: none;
  gap: 1.5rem;
  margin: 0;
  align-items: center;
  font-weight: 600;

  @media (max-width: 768px) {
    flex-direction: column;
    background: #1a1a1a;
    
    top: 70px;
    right: 0;
    padding: 1.5rem 2rem;
    display: ${({ open }) => (open ? "flex" : "none")};
    width: 220px;
    border-radius: 0 0 0 12px;
    box-shadow: -2px 6px 18px #00ffe7;
    z-index: 20;
  }
`;

const NavItem = styled.li``;

const StyledLink = styled(Link)`
  color: white;
  text-decoration: none;
  display: flex;
  align-items: center;
  gap: 0.6rem;
  padding: 0.25rem 0;
  position: relative;
  font-size: 1.05rem;
  transition: all 0.3s ease;

  &:hover {
    color: #00ffe7;
    text-shadow: 0 0 10px #00ffe7;
  }
`;

type NavbarProps = {
  links: { label: string; path: string }[];
};

const getIcon = (label: string) => {
  switch (label.toLowerCase()) {
    case "home":
      return <FiHome />;
    case "dashboard":
      return <FiGrid />;
    case "mail":
      return <FiMail />;
    case "profilo":
      return <FiUser />;
    default:
      return null;
  }
};

const Navbar: React.FC<NavbarProps> = ({ links }) => {
  const [open, setOpen] = useState(false);

  return (
    <Nav>
      <LogoWrapper onClick={() => setOpen(false)}>
        <LogoImg src="/devportal.png" alt="Logo" />
        <LogoText>DevPortal</LogoText>
      </LogoWrapper>

      <Hamburger open={open} onClick={() => setOpen((prev) => !prev)}>
        <span />
        <span />
        <span />
      </Hamburger>

      <NavLinks open={open}>
        {links.map((link) => (
          <NavItem key={link.path}>
            <StyledLink to={link.path} onClick={() => setOpen(false)}>
              {getIcon(link.label)}
              {link.label}
            </StyledLink>
          </NavItem>
        ))}
      </NavLinks>
    </Nav>
  );
};

export default Navbar;
