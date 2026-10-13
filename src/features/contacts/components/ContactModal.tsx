import { useState } from 'react';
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

interface ContactFormProps {
  contact?: ContactDto | null;
  onClose: () => void;
  onSave: (data: SaveContactRequest) => Promise<void>;
}

function ContactForm({ contact, onClose, onSave }: ContactFormProps) {
  const [displayName, setDisplayName] = useState(contact?.displayName ?? '');
  const [firstName, setFirstName] = useState(contact?.firstName ?? '');
  const [lastName, setLastName] = useState(contact?.lastName ?? '');
  const [phoneNumber, setPhoneNumber] = useState(contact?.phoneNumber ?? '');
  const [relationshipLabel, setRelationshipLabel] = useState(contact?.relationshipLabel ?? '');
  const [isSubmitting, setIsSubmitting] = useState(false);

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
        isActive: contact ? contact.isActive : true,
      });
      onClose();
    } catch (error) {
      console.error(error);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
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

      <div className="flex flex-col-reverse sm:flex-row justify-end gap-2 sm:gap-3 mt-6">
        <Button type="button" variant="secondary" onClick={onClose} disabled={isSubmitting} className="w-full sm:w-auto">
          Anuluj
        </Button>
        <Button type="submit" disabled={isSubmitting} className="w-full sm:w-auto">
          {isSubmitting ? 'Zapisywanie...' : 'Zapisz'}
        </Button>
      </div>
    </form>
  );
}

export function ContactModal({ isOpen, onClose, onSave, contact }: ContactModalProps) {
  return (
    <Modal isOpen={isOpen} onClose={onClose} title={contact ? "Edytuj kontakt" : "Dodaj nowy kontakt"}>
      {isOpen && (
        <ContactForm
          key={contact?.contactId ?? 'new'}
          contact={contact}
          onClose={onClose}
          onSave={onSave}
        />
      )}
    </Modal>
  );
}
