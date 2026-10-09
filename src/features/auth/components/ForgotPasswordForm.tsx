import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Input } from '../../../components/ui/Input';
import { Button } from '../../../components/ui/Button';
import { Mail } from 'lucide-react';
import type { ForgotPasswordFormValues } from '../../../types/auth.types';

interface ForgotPasswordFormProps {
  onSubmit: (data: ForgotPasswordFormValues) => void;
  isLoading?: boolean;
}

export const ForgotPasswordForm: React.FC<ForgotPasswordFormProps> = ({ onSubmit, isLoading }) => {
  const navigate = useNavigate();
  const [email, setEmail] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (email.trim()) {
      onSubmit({ email });
    }
  };

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-6 w-full max-w-md mx-auto">
      <div className="flex flex-col gap-4">
        <Input
          label="Adres e-mail"
          type="email"
          placeholder="Wprowadź e-mail"
          helperText="Na ten adres wyślemy link do zresetowania hasła."
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          leftIcon={<Mail className="w-5 h-5" />}
          required
        />
      </div>

      <div className="flex flex-col gap-3 mt-2">
        <Button type="submit" isLoading={isLoading} className="w-full">
          Wyślij link
        </Button>
        <Button 
          type="button" 
          variant="text" 
          className="w-full"
          onClick={() => navigate('/login')}
        >
          Powrót do logowania
        </Button>
      </div>
    </form>
  );
};
