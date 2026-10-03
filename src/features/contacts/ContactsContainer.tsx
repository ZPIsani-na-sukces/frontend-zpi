import React, { useState } from 'react';
import { useActiveSenior } from '../../contexts/ActiveSeniorContext';
import { useContacts } from '../../hooks/queries/useContacts';
import { useCreateContact, useUpdateContact, useDeleteContact } from '../../hooks/mutations/useContacts';
import { ContactModal } from './components/ContactModal';
import { Button } from '../../components/ui/Button';
import { LoadMoreButton } from '../../components/ui/LoadMoreButton';
import { PageHeader } from '../../components/ui/PageHeader';
import type { ContactDto, SaveContactRequest } from '../../types/contacts.types';
import { Phone, Edit, Trash2 } from 'lucide-react';

export function ContactsContainer() {
  const { activeSenior } = useActiveSenior();
  const seniorId = activeSenior?.senior.userId;
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingContact, setEditingContact] = useState<ContactDto | null>(null);

  const { data, isLoading, error, fetchNextPage, hasNextPage, isFetchingNextPage } = useContacts(seniorId);
  const createContact = useCreateContact(seniorId!);
  const updateContact = useUpdateContact(seniorId!);
  const deleteContact = useDeleteContact(seniorId!);

  if (!seniorId) {
    return <div className="text-gray-500">Wybierz seniora, aby zarządzać kontaktami.</div>;
  }

  const handleSaveContact = async (data: SaveContactRequest) => {
    if (editingContact) {
      await updateContact.mutateAsync({ contactId: editingContact.contactId, data });
    } else {
      await createContact.mutateAsync(data);
    }
  };

  const handleDelete = async (contactId: string) => {
    if (window.confirm('Czy na pewno chcesz usunąć ten kontakt?')) {
      await deleteContact.mutateAsync(contactId);
    }
  };

  const openModalForNew = () => {
    setEditingContact(null);
    setIsModalOpen(true);
  };

  const openModalForEdit = (contact: ContactDto) => {
    setEditingContact(contact);
    setIsModalOpen(true);
  };

  return (
    <div className="space-y-6 max-w-7xl mx-auto p-4 md:p-8">
      <PageHeader 
        title="Kontakty seniora" 
        description="Zarządzaj książką adresową i numerami ICE swojego podopiecznego."
        action={
          <Button onClick={openModalForNew}>Dodaj kontakt</Button>
        }
      />

      {isLoading ? (
        <div>Ładowanie kontaktów...</div>
      ) : error ? (
        <div className="text-red-500">Wystąpił błąd podczas pobierania kontaktów.</div>
      ) : (
        <>
          <div className="bg-white rounded-lg border border-gray-200 shadow-sm overflow-hidden">
            <table className="w-full text-left border-collapse">
              <thead className="bg-gray-50 border-b border-gray-200">
                <tr>
                  <th className="px-6 py-3 text-sm font-medium text-gray-500">Osoba</th>
                  <th className="px-6 py-3 text-sm font-medium text-gray-500">Relacja</th>
                  <th className="px-6 py-3 text-sm font-medium text-gray-500">Telefon</th>
                  <th className="px-6 py-3 text-sm font-medium text-gray-500 text-right">Akcje</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200">
                {data?.pages.map((page, i) => (
                  <React.Fragment key={i}>
                    {page.items.map((contact: ContactDto) => (
                      <tr key={contact.contactId} className="hover:bg-gray-50">
                        <td className="px-6 py-4">
                          <div className="font-medium text-gray-900">{contact.displayName}</div>
                          {(contact.firstName || contact.lastName) && (
                            <div className="text-sm text-gray-500">
                              {contact.firstName} {contact.lastName}
                            </div>
                          )}
                        </td>
                        <td className="px-6 py-4 text-gray-600">{contact.relationshipLabel || '-'}</td>
                        <td className="px-6 py-4">
                          <a
                            href={`tel:${contact.phoneNumber}`}
                            className="inline-flex items-center text-primary-600 hover:text-primary-700"
                          >
                            <Phone className="w-4 h-4 mr-2" />
                            {contact.phoneNumber}
                          </a>
                        </td>
                        <td className="px-6 py-4 text-right space-x-3">
                          <button
                            onClick={() => openModalForEdit(contact)}
                            className="text-gray-500 hover:text-gray-700"
                            title="Edytuj"
                          >
                            <Edit className="w-5 h-5" />
                          </button>
                          <button
                            onClick={() => handleDelete(contact.contactId)}
                            className="text-red-500 hover:text-red-700"
                            title="Usuń"
                          >
                            <Trash2 className="w-5 h-5" />
                          </button>
                        </td>
                      </tr>
                    ))}
                  </React.Fragment>
                ))}
                {data?.pages[0]?.items.length === 0 && (
                  <tr>
                    <td colSpan={4} className="px-6 py-8 text-center text-gray-500">
                      Brak przypisanych kontaktów.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
          {hasNextPage && (
            <LoadMoreButton 
              onClick={() => fetchNextPage()} 
              isLoading={isFetchingNextPage} 
            />
          )}
        </>
      )}

      <ContactModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onSave={handleSaveContact}
        contact={editingContact}
      />
    </div>
  );
}
