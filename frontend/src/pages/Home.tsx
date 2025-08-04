import React from 'react';
import { Link } from 'react-router-dom';
import styled from 'styled-components';

const Container = styled.div`
  min-height: calc(100vh - 120px); /* spazio per header/footer */
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  padding: 2rem;
  text-align: center;
  background-color: ${({ theme }) => theme.colors.background};
  color: ${({ theme }) => theme.colors.text};
`;

const Title = styled.h1`
  font-size: 2.8rem;
  font-weight: 700;
  margin-bottom: 0.5rem;
`;

const Subtitle = styled.p`
  font-size: 1.1rem;
  color: ${({ theme }) => theme.colors.textSecondary || '#666'};
  margin-bottom: 2.5rem;
  max-width: 380px;
`;

const Button = styled(Link)`
  display: inline-block;
  padding: 0.8rem 2rem;
  margin: 0 0.75rem;
  border-radius: 5px;
  background-color: ${({ theme }) => theme.colors.primary || '#007bff'};
  color: white;
  font-weight: 600;
  font-size: 1rem;
  text-decoration: none;
  transition: background-color 0.25s ease;

  &:hover {
    background-color: ${({ theme }) => theme.colors.primaryDark || '#0056b3'};
  }
`;

const Home: React.FC = () => {
  return (
    <Container>
      <Title>Benvenuto su DevPortal</Title>
      <Subtitle>Accedi o registrati per iniziare a gestire il tuo portale in modo semplice e veloce.</Subtitle>
      <div>
        <Button to="/login">Accedi</Button>
        <Button to="/register">Registrati</Button>
      </div>
    </Container>
  );
};

export default Home;
