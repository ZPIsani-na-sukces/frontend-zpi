import { useState, useEffect } from 'react';
import { Modal } from '../../../components/ui/Modal';
import { Input } from '../../../components/ui/Input';
import { Button } from '../../../components/ui/Button';
import type { ContactDto, SaveContactRequest } from '../../../types/contacts.types';

interface ContactModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSave: (data: SaveContactRequest) => Promise<void>;
  contact?: ContactDto | null;
}

export function ContactModal({ isOpen, onClose, onSave, contact }: ContactModalProps) {
  const [displayName, setDisplayName] = useState('');
  const [firstName, setFirstName] = useState('');
  const [lastName, setLastName] = useState('');
  const [phoneNumber, setPhoneNumber] = useState('');
  const [relationshipLabel, setRelationshipLabel] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    if (isOpen) {
      setDisplayName(contact?.displayName ?? '');
      setFirstName(contact?.firstName ?? '');
      setLastName(contact?.lastName ?? '');
      setPhoneNumber(contact?.phoneNumber ?? '');
      setRelationshipLabel(contact?.relationshipLabel ?? '');
    }
  }, [isOpen, contact]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    try {
      await onSave({
        displayName,
        firstName: firstName || null,
        lastName: lastName || null,
        phoneNumber,
        relationshipLabel: relationshipLabel || null,
        isActive: contact ? contact.isActive : true
      });
      onClose();
    } catch (error) {
      console.error(error);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <Modal isOpen={isOpen} onClose={onClose} title={contact ? "Edytuj kontakt" : "Dodaj nowy kontakt"}>
      <form onSubmit={handleSubmit} className="space-y-4 mt-4">
        <Input
          label="Nazwa wyświetlana *"
          value={displayName}
          onChange={(e) => setDisplayName(e.target.value)}
          required
        />
        <Input
          label="Imię"
          value={firstName}
          onChange={(e) => setFirstName(e.target.value)}
        />
        <Input
          label="Nazwisko"
          value={lastName}
          onChange={(e) => setLastName(e.target.value)}
        />
        <Input
          label="Numer telefonu *"
          value={phoneNumber}
          onChange={(e) => setPhoneNumber(e.target.value)}
          required
        />
        <Input
          label="Relacja (np. syn, córka, sąsiad)"
          value={relationshipLabel}
          onChange={(e) => setRelationshipLabel(e.target.value)}
        />
        
        <div className="flex justify-end gap-3 mt-6">
          <Button type="button" variant="secondary" onClick={onClose} disabled={isSubmitting}>
            Anuluj
          </Button>
          <Button type="submit" disabled={isSubmitting}>
            {isSubmitting ? 'Zapisywanie...' : 'Zapisz'}
          </Button>
        </div>
      </form>
    </Modal>
  );
}
