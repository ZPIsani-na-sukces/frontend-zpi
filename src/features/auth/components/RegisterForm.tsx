import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Input } from '../../../components/ui/Input';
import { Button } from '../../../components/ui/Button';
import { Mail, Phone, User, Lock } from 'lucide-react';
import type { RegisterFormValues } from '../../../types/auth.types';

interface RegisterFormProps {
  onSubmit: (data: RegisterFormValues) => void;
  isLoading?: boolean;
}

export const RegisterForm: React.FC<RegisterFormProps> = ({ onSubmit, isLoading }) => {
  const navigate = useNavigate();
  const [firstName, setFirstName] = useState('');
  const [lastName, setLastName] = useState('');
  const [email, setEmail] = useState('');
  const [phoneNumber, setPhoneNumber] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    if (password !== confirmPassword) {
      setError('Hasła nie są takie same');
      return;
    }

    if (password.length < 12) {
      setError('Hasło musi mieć co najmniej 12 znaków');
      return;
    }

    onSubmit({ firstName, lastName, email, phoneNumber, password });
  };

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-6 w-full max-w-md mx-auto">
      <div className="flex flex-col gap-4">
        <Input
          label="Imię"
          placeholder="Wprowadź imię"
          value={firstName}
          onChange={(e) => setFirstName(e.target.value)}
          leftIcon={<User className="w-5 h-5" />}
          required
        />
        <Input
          label="Nazwisko"
          placeholder="Wprowadź nazwisko"
          value={lastName}
          onChange={(e) => setLastName(e.target.value)}
          leftIcon={<User className="w-5 h-5" />}
          required
        />
        <Input
          label="Adres e-mail"
          type="email"
          placeholder="Wprowadź e-mail"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          leftIcon={<Mail className="w-5 h-5" />}
          required
        />
        <Input
          label="Numer telefonu"
          type="tel"
          placeholder="Wprowadź numer telefonu"
          value={phoneNumber}
          onChange={(e) => setPhoneNumber(e.target.value)}
          leftIcon={<Phone className="w-5 h-5" />}
          required
        />
        <Input
          label="Hasło"
          type="password"
          placeholder="Utwórz hasło"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          leftIcon={<Lock className="w-5 h-5" />}
          required
        />
        <Input
          label="Powtórz hasło"
          type="password"
          placeholder="Powtórz hasło"
          value={confirmPassword}
          onChange={(e) => setConfirmPassword(e.target.value)}
          leftIcon={<Lock className="w-5 h-5" />}
          errorText={error}
          required
        />
      </div>

      <div className="flex flex-col gap-3 mt-2">
        <Button type="submit" isLoading={isLoading} className="w-full">
          Zarejestruj się
        </Button>
        <Button 
          type="button" 
          variant="text" 
          className="w-full"
          onClick={() => navigate('/login')}
        >
          Masz już konto? Zaloguj się
        </Button>
      </div>
    </form>
  );
};
