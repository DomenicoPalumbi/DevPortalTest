import React, { useState } from "react";
import styled from "styled-components";
import { useAuth } from "../context/AuthContext";
import { useNavigate } from "react-router-dom";
import { FiUsers, FiFolder, FiCheckSquare, FiLogOut } from "react-icons/fi";
import Chatbot from "../components/ChatBot"; // importa il tuo componente chatbot

// Layout base
const Container = styled.div`
  display: flex;
  min-height: 100vh;
  font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
  position: relative;
`;

// Sidebar
const Sidebar = styled.aside`
  width: 100px;
  background: #0f0f23;
  color: white;
  display: flex;
  flex-direction: column;
  align-items: center;
  padding: 2rem 0;
`;

const NavButton = styled.button<{ active?: boolean }>`
  background: none;
  border: none;
  color: ${({ active }) => (active ? "#4fd1c5" : "#fff")};
  margin: 1rem 0;
  cursor: pointer;
  text-align: center;
  display: flex;
  flex-direction: column;
  align-items: center;

  svg {
    font-size: 1.6rem;
  }

  span {
    font-size: 0.75rem;
    margin-top: 0.3rem;
  }

  &:hover {
    color: #4fd1c5;
  }
`;

const LogoutButton = styled(NavButton)`
  margin-top: auto;
  color: #e74c3c;

  &:hover {
    color: #ff6b6b;
  }
`;

// Contenuto principale
const Main = styled.main`
  padding-top: 80px;
  margin-left: 100px;
  background-color: #f5f6fa;
  min-height: 100vh;
  box-sizing: border-box;
  padding-bottom: 150px; /* se hai chatbot fixed */
  display: flex;
  flex-direction: column;
  align-items: center;
`;


const Welcome = styled.h2`
  font-size: 2rem;
  margin-bottom: 2rem;
`;

const StatsGrid = styled.div`
  display: flex;
  gap: 2rem;
  flex-wrap: wrap;
  justify-content: center; /* <-- centra le card */
  max-width: 1000px;
  width: 100%;
  margin-bottom: 2.5rem;
`;


const StatCard = styled.div`
  background: white;
  width: 240px;
  padding: 1.5rem;
  border-radius: 16px;
  box-shadow: 0 8px 24px rgba(0, 0, 0, 0.05);
  text-align: center;
  transition: transform 0.2s ease;

  &:hover {
    transform: translateY(-4px);
  }
`;


const StatNumber = styled.div`
  font-size: 2.4rem;
  font-weight: 700;
  color: #00adb5;
`;

const StatLabel = styled.div`
  font-size: 1rem;
  color: #6c7a89;
  margin-top: 0.5rem;
`;


const Section = styled.section`
  background: white;
  padding: 2rem;
  border-radius: 12px;
  box-shadow: 0 8px 18px rgba(0,0,0,0.04);
`;

const SectionTitle = styled.h3`
  font-size: 1.5rem;
  margin-bottom: 1rem;
  color: #2f3e6b;
`;

const Placeholder = styled.p`
  color: #7f8c8d;
`;

const Dashboard: React.FC = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState<"team" | "projects" | "tasks">("projects");

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  const renderContent = () => {
    switch (activeTab) {
      case "team":
        return (
          <Section>
            <SectionTitle>Team</SectionTitle>
            <Placeholder>Gestione membri del team</Placeholder>
          </Section>
        );
      case "projects":
        return (
          <Section>
            <SectionTitle>Progetti Attivi</SectionTitle>
            <Placeholder>Lista dei progetti attivi</Placeholder>
          </Section>
        );
      case "tasks":
        return (
          <Section>
            <SectionTitle>Attività Assegnate</SectionTitle>
            <Placeholder>Lista delle attività recenti</Placeholder>
          </Section>
        );
      default:
        return null;
    }
  };

  return (
    <Container>
      <Sidebar>
        <NavButton active={activeTab === "projects"} onClick={() => setActiveTab("projects")}>
          <FiFolder />
          <span>Progetti</span>
        </NavButton>
        <NavButton active={activeTab === "team"} onClick={() => setActiveTab("team")}>
          <FiUsers />
          <span>Team</span>
        </NavButton>
        <NavButton active={activeTab === "tasks"} onClick={() => setActiveTab("tasks")}>
          <FiCheckSquare />
          <span>Task</span>
        </NavButton>
        <LogoutButton onClick={handleLogout}>
          <FiLogOut />
          <span>Logout</span>
        </LogoutButton>
      </Sidebar>

      <Main>
        <Welcome>Ciao, {user?.name || "Utente"} 👋</Welcome>

        <StatsGrid>
          <StatCard>
            <StatNumber>5</StatNumber>
            <StatLabel>Progetti attivi</StatLabel>
          </StatCard>
          <StatCard>
            <StatNumber>12</StatNumber>
            <StatLabel>Task assegnati</StatLabel>
          </StatCard>
          <StatCard>
            <StatNumber>3</StatNumber>
            <StatLabel>Messaggi</StatLabel>
          </StatCard>
        </StatsGrid>

        {renderContent()}
      </Main>

      {/* Qui richiami il tuo componente Chatbot */}
      <Chatbot />
    </Container>
  );
};

export default Dashboard;
