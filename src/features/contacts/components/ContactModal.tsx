import { useState } from 'react';
import { Modal } from '../../../components/ui/Modal';
import { Input } from '../../../components/ui/Input';
import { Button } from '../../../components/ui/Button';
import type { ContactDto, SaveContactRequest } from '../../../types/contacts.types';

interface ContactModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSave: (data: SaveContactRequest) => void;
  contact?: ContactDto | null;
  isLoading: boolean;
}

interface ContactFormProps {
  contact?: ContactDto | null;
  onClose: () => void;
  onSave: (data: SaveContactRequest) => void;
  isLoading: boolean;
}

function ContactForm({ contact, onClose, onSave, isLoading }: ContactFormProps) {
  const [displayName, setDisplayName] = useState(contact?.displayName ?? '');
  const [firstName, setFirstName] = useState(contact?.firstName ?? '');
  const [lastName, setLastName] = useState(contact?.lastName ?? '');
  const [phoneNumber, setPhoneNumber] = useState(contact?.phoneNumber ?? '');
  const [relationshipLabel, setRelationshipLabel] = useState(contact?.relationshipLabel ?? '');

  const canSave = Boolean(displayName.trim() && phoneNumber.trim());

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!canSave) return;
    onSave({
      displayName: displayName.trim(),
      firstName: firstName.trim() || null,
      lastName: lastName.trim() || null,
      phoneNumber: phoneNumber.trim(),
      relationshipLabel: relationshipLabel.trim() || null,
      isActive: contact ? contact.isActive : true,
    });
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4 mt-4">
      <Input
        label="Nazwa wyświetlana"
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
        label="Numer telefonu"
        value={phoneNumber}
        onChange={(e) => setPhoneNumber(e.target.value)}
        required
      />
      <Input
        label="Relacja (np. syn, córka, sąsiad)"
        value={relationshipLabel}
        onChange={(e) => setRelationshipLabel(e.target.value)}
      />

      <div className="flex flex-col-reverse sm:flex-row justify-end gap-2 sm:gap-3 mt-6">
        <Button type="button" variant="secondary" onClick={onClose} disabled={isLoading} className="w-full sm:w-auto">
          Anuluj
        </Button>
        <Button type="submit" isLoading={isLoading} disabled={!canSave} className="w-full sm:w-auto">
          {isLoading ? 'Zapisywanie...' : 'Zapisz'}
        </Button>
      </div>
    </form>
  );
}

export function ContactModal({ isOpen, onClose, onSave, contact, isLoading }: ContactModalProps) {
  return (
    <Modal isOpen={isOpen} onClose={onClose} title={contact ? "Edytuj kontakt" : "Dodaj nowy kontakt"}>
      {isOpen && (
        <ContactForm
          key={contact?.contactId ?? 'new'}
          contact={contact}
          onClose={onClose}
          onSave={onSave}
          isLoading={isLoading}
        />
      )}
    </Modal>
  );
}
