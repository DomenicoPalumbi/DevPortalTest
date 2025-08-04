import React from "react";
import styled from "styled-components";
import { FiFacebook, FiTwitter, FiLinkedin, FiInstagram } from "react-icons/fi";

const FooterContainer = styled.footer`
  width: 100%;
  background: #0f0f23;
  height:120px;
  padding: 2rem 3rem;
  display: flex;
  flex-direction: column;
  align-items: center;
  font-family: "Segoe UI", Tahoma, Geneva, Verdana, sans-serif;
  color: #eee;
  user-select: none;
`;

const FooterContent = styled.div`
  display: flex;
  justify-content: space-between;
  width: 100%;
  max-width: 1200px;
  gap: 3rem;

  @media (max-width: 768px) {
    flex-direction: column;
    gap: 2rem;
    align-items: center;
  }
`;

const FooterLogo = styled.div`
  font-size: 1.2rem;
  font-weight: bold;
  color: white;
`;

const FooterLinks = styled.ul`
  list-style: none;
  display: flex;
  gap: 2rem;
  padding: 0;
  margin: 0;
  align-items: center;

  @media (max-width: 768px) {
    flex-wrap: wrap;
    justify-content: center;
    gap: 1rem;
  }
`;

const FooterLink = styled.a`
  color: #bbb;
  font-weight: 500;
  text-decoration: none;
  transition: color 0.3s ease;

  &:hover {
    color: #ffffff;
  }
`;

const SocialIcons = styled.div`
  display: flex;
  gap: 1.5rem;

  a {
    color: #bbb;
    font-size: 1.4rem;
    transition: color 0.3s ease;

    &:hover {
      color: #ffffff;
    }
  }
`;

const Copyright = styled.div`
  margin-top: 2rem;
  font-size: 0.9rem;
  color: #777;
  text-align: center;
`;

const Footer: React.FC = () => {
  return (
    <FooterContainer>
      <FooterContent>
        <FooterLogo>DevPortal</FooterLogo>

        <FooterLinks>
          <li>
            <FooterLink href="/contatti">Contatti</FooterLink>
          </li>
          <li>
            <FooterLink href="/privacy">Privacy</FooterLink>
          </li>
          <li>
            <FooterLink href="/termini">Termini</FooterLink>
          </li>
        </FooterLinks>

        <SocialIcons>
          <a href="https://facebook.com" target="_blank" rel="noopener noreferrer" aria-label="Facebook">
            <FiFacebook />
          </a>
          <a href="https://twitter.com" target="_blank" rel="noopener noreferrer" aria-label="Twitter">
            <FiTwitter />
          </a>
          <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn">
            <FiLinkedin />
          </a>
          <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" aria-label="Instagram">
            <FiInstagram />
          </a>
        </SocialIcons>
      </FooterContent>

      <Copyright>© {new Date().getFullYear()} DevPortal. Tutti i diritti riservati.</Copyright>
    </FooterContainer>
  );
};

export default Footer;
