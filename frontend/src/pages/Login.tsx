import React, { useState } from "react";
import styled from "styled-components";
import { useAuth } from "../context/AuthContext";
import { useNavigate } from "react-router-dom";

const Card = styled.div`
  max-width: 800px;
  margin: 6rem auto;
  padding: 2rem;
  background: white;
  border-radius: 12px;
  box-shadow: 0 8px 24px rgba(0,0,0,0.12);
  display: flex;
  font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;

  @media (max-width: 768px) {
    flex-direction: column;
    max-width: 400px;
  }
`;

const FormWrapper = styled.div`
  flex: 1;
  padding-right: 2rem;

  @media (max-width: 768px) {
    padding-right: 0;
    margin-bottom: 2rem;
  }
`;

const MascotWrapper = styled.div`
  flex: 1;
  display: flex;
  justify-content: center;
  align-items: center;
`;

const MascotImage = styled.img`
  max-width: 100%;
  max-height: 300px;
  border-radius: 8px;
  object-fit: contain;
`;

const Title = styled.h2`
  font-size: 2.25rem;
  color: #222;
  margin-bottom: 2rem;
  font-weight: 700;
  text-align: center;
`;

const Input = styled.input`
  width: 100%;
  padding: 0.85rem 1rem;
  margin-bottom: 1.25rem;
  border: 1.5px solid #ddd;
  border-radius: 8px;
  font-size: 1rem;
  transition: border-color 0.3s ease;

  &:focus {
    outline: none;
    border-color: #4f46e5;
    box-shadow: 0 0 6px rgba(79, 70, 229, 0.4);
  }
`;

const Button = styled.button`
  width: 100%;
  padding: 0.9rem;
  background-color: #4f46e5;
  color: white;
  border: none;
  border-radius: 8px;
  font-weight: 700;
  font-size: 1.1rem;
  cursor: pointer;
  transition: background-color 0.3s ease, box-shadow 0.25s ease;

  &:hover {
    background-color: #4338ca;
    box-shadow: 0 4px 14px rgba(67, 56, 202, 0.4);
  }

  &:active {
    background-color: #3730a3;
  }
`;

const ErrorMsg = styled.p`
  color: #ef4444;
  margin-bottom: 1.5rem;
  font-weight: 600;
  text-align: center;
`;

const RegisterLink = styled.p`
  margin-top: 1.8rem;
  text-align: center;
  font-size: 0.95rem;
  color: #555;

  a {
    color: #4f46e5;
    font-weight: 600;
    text-decoration: none;

    &:hover {
      text-decoration: underline;
    }
  }
`;

const Login: React.FC = () => {
  const { login } = useAuth();
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");

    try {
      const res = await fetch("http://localhost:3001/auth/login", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ email, password }),
      });

      const data = await res.json();

      if (!res.ok) {
        setError(data.error || "Errore durante il login");
        return;
      }

      login(data.token, data.user);
      navigate("/dashboard");
    } catch (err) {
      console.error(err);
      setError("Errore di rete");
    }
  };

  return (
    <Card>
      <FormWrapper>
        <Title>Accedi a DevPortal</Title>
        {error && <ErrorMsg>{error}</ErrorMsg>}
        <form onSubmit={handleSubmit}>
          <Input
            type="email"
            placeholder="Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
            autoFocus
          />
          <Input
            type="password"
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />
          <Button type="submit">Accedi</Button>
        </form>
        <RegisterLink>
          Non hai un account? <a href="/register">Registrati</a>
        </RegisterLink>
      </FormWrapper>

      <MascotWrapper>
        <MascotImage src="mascotte.png" alt="Mascotte DevPortal" />
      </MascotWrapper>
    </Card>
  );
};

export default Login;
