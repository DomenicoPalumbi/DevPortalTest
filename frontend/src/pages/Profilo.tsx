import React from "react";
import styled from "styled-components";
import { useAuth } from "../context/AuthContext";

const Container = styled.div`
  max-width: 700px;
  margin: 4rem auto;
  padding: 2rem;
`;

const Card = styled.div`
  background-color: #1e1e1e;
  padding: 2rem;
  border-radius: 12px;
  box-shadow: 0 0 10px rgba(0, 255, 247, 0.1);
  color: #ffffff;
`;

const Title = styled.h1`
  font-size: 1.8rem;
  margin-bottom: 1.5rem;
  color: #00fff7;
  font-weight: 700;
  border-bottom: 1px solid #333;
  padding-bottom: 0.5rem;
`;

const InfoRow = styled.div`
  margin-bottom: 1rem;
`;

const Label = styled.span`
  font-weight: 600;
  color: #bbbbbb;
  display: inline-block;
  width: 120px;
`;

const Value = styled.span`
  color: #eeeeee;
`;

const ButtonGroup = styled.div`
  margin-top: 2rem;
  display: flex;
  gap: 1rem;
`;

const Button = styled.button`
  background-color: #00fff7;
  color: #000;
  padding: 0.6rem 1.2rem;
  border: none;
  border-radius: 8px;
  font-weight: 600;
  cursor: pointer;
  transition: background 0.3s ease;

  &:hover {
    background-color: #5effff;
  }
`;

const Profile: React.FC = () => {
  const { user } = useAuth(); // Assumendo che user contenga almeno name ed email

  return (
    <Container>
      <Card>
        <Title>Il tuo Profilo</Title>

        <InfoRow>
          <Label>Nome:</Label>
          <Value>{user?.name || "Non disponibile"}</Value>
        </InfoRow>

        <InfoRow>
          <Label>Email:</Label>
          <Value>{user?.email || "Non disponibile"}</Value>
        </InfoRow>
        { <InfoRow>
          <Label>Ruolo:</Label>
          <Value>{user?.role || "Utente"}</Value>
        </InfoRow> }

        <ButtonGroup>
          <Button onClick={() => alert("Modifica profilo in arrivo!")}>
            Modifica
          </Button>
          <Button onClick={() => alert("Funzione cambio password in arrivo!")}>
            Cambia Password
          </Button>
        </ButtonGroup>
      </Card>
    </Container>
  );
};

export default Profile;
