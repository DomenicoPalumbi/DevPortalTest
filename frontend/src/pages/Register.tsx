import React, { useState } from "react";
import styled from "styled-components";
import { useNavigate } from "react-router-dom";

const Card = styled.div`
  max-width: 800px;
  margin: 6rem auto;
  padding: 2rem;
  background: white;
  border-radius: 12px;
  box-shadow: 0 8px 24px rgba(0, 0, 0, 0.12);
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

const SuccessMsg = styled.p`
  color: #22c55e;
  margin-bottom: 1.5rem;
  font-weight: 600;
  text-align: center;
`;

const LoginLink = styled.p`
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

const Register: React.FC = () => {
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [name, setName] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setSuccess("");

    if (password !== confirmPassword) {
      setError("Le password non corrispondono");
      return;
    }

    try {
      const res = await fetch("http://localhost:3001/auth/register", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ email, name, password }),
      });

      const data = await res.json();

      if (!res.ok) {
        setError(data.error || "Errore durante la registrazione");
        return;
      }

      setSuccess("Registrazione avvenuta con successo! Reindirizzamento in corso...");
      setTimeout(() => {
        navigate("/login");
      }, 2000);
    } catch (err) {
      console.error(err);
      setError("Errore di rete");
    }
  };

  return (
    <Card>
      <FormWrapper>
        <Title>Crea il tuo account</Title>
        {error && <ErrorMsg>{error}</ErrorMsg>}
        {success && <SuccessMsg>{success}</SuccessMsg>}
        <form onSubmit={handleSubmit}>
          <Input
            type="text"
            placeholder="Nome"
            value={name}
            onChange={(e) => setName(e.target.value)}
            required
          />
          <Input
            type="email"
            placeholder="Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />
          <Input
            type="password"
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
            minLength={6}
          />
          <Input
            type="password"
            placeholder="Conferma Password"
            value={confirmPassword}
            onChange={(e) => setConfirmPassword(e.target.value)}
            required
            minLength={6}
          />
          <Button type="submit">Registrati</Button>
        </form>
        <LoginLink>
          Hai già un account? <a href="/login">Accedi</a>
        </LoginLink>
      </FormWrapper>

      <MascotWrapper>
        <MascotImage src="mascotte.png" alt="Mascotte DevPortal" />
      </MascotWrapper>
    </Card>
  );
};

export default Register;
