import React, { useState } from 'react';
import styled from 'styled-components';
import axios from 'axios';

const Container = styled.div`
  max-width: 520px;
  margin: 3rem auto;
  padding: 2rem 2.5rem;
  background: #fff;
  border-radius: 12px;
  box-shadow: 0 6px 16px rgba(0,0,0,0.12);
  font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
`;

const Title = styled.h2`
  margin-bottom: 1.8rem;
  color: #2c3e50;
  font-weight: 700;
  text-align: center;
`;

const FormElement = styled.form`
  display: flex;
  flex-direction: column;
  gap: 1.2rem;
`;

const Input = styled.input`
  padding: 0.75rem 1rem;
  font-size: 1rem;
  border: 1.8px solid #ccc;
  border-radius: 8px;
  transition: border-color 0.3s ease;
  
  &:focus {
    border-color: #3498db;
    outline: none;
  }
`;

const Textarea = styled.textarea`
  padding: 0.75rem 1rem;
  font-size: 1rem;
  border: 1.8px solid #ccc;
  border-radius: 8px;
  resize: vertical;
  min-height: 130px;
  transition: border-color 0.3s ease;
  
  &:focus {
    border-color: #3498db;
    outline: none;
  }
`;

const Select = styled.select`
  padding: 0.75rem 1rem;
  font-size: 1rem;
  border: 1.8px solid #ccc;
  border-radius: 8px;
  background: white;
  transition: border-color 0.3s ease;

  &:focus {
    border-color: #3498db;
    outline: none;
  }
`;

const FileInput = styled.input`
  border-radius: 8px;
`;

const Button = styled.button`
  padding: 0.85rem 1.5rem;
  background-color: #3498db;
  color: white;
  font-weight: 700;
  border: none;
  border-radius: 10px;
  cursor: pointer;
  font-size: 1.1rem;
  transition: background-color 0.25s ease;

  &:hover {
    background-color: #2c80b4;
  }

  &:disabled {
    background-color: #a5c9f3;
    cursor: not-allowed;
  }
`;

const StatusMessage = styled.p<{ hasError?: boolean }>`
  margin-top: 1rem;
  color: ${({ hasError }) => (hasError ? '#e74c3c' : '#27ae60')};
  font-weight: 600;
  text-align: center;
`;



const EmailForm: React.FC = () => {
  const [recipientEmail, setRecipientEmail] = useState('');
  const [subject, setSubject] = useState('');
  const [body, setBody] = useState('');
  const [provider, setProvider] = useState('zoho');
  const [attachments, setAttachments] = useState<FileList | null>(null);
  const [statusMessage, setStatusMessage] = useState('');
  const [isError, setIsError] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setAttachments(e.target.files);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!recipientEmail || !subject || !body || !provider) {
      setIsError(true);
      setStatusMessage('Compila tutti i campi, incluso il provider.');
      return;
    }

    setLoading(true);
    setStatusMessage('');
    setIsError(false);

    const formData = new FormData();
    formData.append('recipientEmail', recipientEmail);
    formData.append('subject', subject);
    formData.append('body', body);
    formData.append('provider', provider);

    if (attachments) {
      Array.from(attachments).forEach((file) => {
        formData.append('attachments', file);
      });
    }

    try {
      const token = localStorage.getItem('token'); // o come gestisci il token

      const response = await axios.post('http://localhost:3001/message/send', formData, {
        headers: {
          Authorization: `Bearer ${token}`,
          'Content-Type': 'multipart/form-data',
        },
      });

      setStatusMessage(response.data.message || 'Email inviata con successo!');
      setIsError(false);
      setRecipientEmail('');
      setSubject('');
      setBody('');
      setProvider('zoho');
      setAttachments(null);
    } catch (error: any) {
      setIsError(true);
      setStatusMessage(error.response?.data?.error || 'Errore durante l\'invio.');
      console.error('Errore durante invio:', error.response?.data || error.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <Container>
      <Title>Invia Email</Title>
      <FormElement onSubmit={handleSubmit} encType="multipart/form-data">
        <Input
          type="email"
          placeholder="Email destinatario"
          value={recipientEmail}
          onChange={(e) => setRecipientEmail(e.target.value)}
          required
        />

        <Input
          type="text"
          placeholder="Oggetto"
          value={subject}
          onChange={(e) => setSubject(e.target.value)}
          required
        />

        <Textarea
          placeholder="Testo del messaggio"
          value={body}
          onChange={(e) => setBody(e.target.value)}
          required
        />

        <Select
          value={provider}
          onChange={(e) => setProvider(e.target.value)}
          required
        >
          <option value="zoho">Zoho</option>
          <option value="gmail">Gmail</option>
        </Select>

        <FileInput
          type="file"
          multiple
          onChange={handleFileChange}
          accept="*/*"
        />

        <Button type="submit" disabled={loading}>
          {loading ? 'Invio...' : 'Invia Email'}
        </Button>

    {statusMessage && <StatusMessage hasError={isError}>{statusMessage}</StatusMessage>}


      </FormElement>
    </Container>
  );
};

export default EmailForm;
