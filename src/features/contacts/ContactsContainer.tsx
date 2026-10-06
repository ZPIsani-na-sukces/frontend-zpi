import React, { useState } from 'react';
import { useActiveSenior } from '../../contexts/ActiveSeniorContext';
import { useContacts } from '../../hooks/queries/useContacts';
import { useCreateContact, useUpdateContact, useDeleteContact } from '../../hooks/mutations/useContacts';
import { ContactModal } from './components/ContactModal';
import { Button } from '../../components/ui/Button';
import { ConfirmDialog } from '../../components/ui/ConfirmDialog';
import { LoadMoreButton } from '../../components/ui/LoadMoreButton';
import { PageHeader } from '../../components/ui/PageHeader';
import { Table, TableHeader, TableBody, TableRow, TableHead, TableCell, TableEmpty } from '../../components/ui/Table';
import type { ContactDto, SaveContactRequest } from '../../types/contacts.types';
import { Phone, Edit, Trash2 } from 'lucide-react';
import { PageLayout } from '../../components/layout/PageLayout';

export function ContactsContainer() {
  const { activeSenior } = useActiveSenior();
  const seniorId = activeSenior?.senior.userId;
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingContact, setEditingContact] = useState<ContactDto | null>(null);
  const [contactToDelete, setContactToDelete] = useState<string | null>(null);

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

  const handleDelete = (contactId: string) => {
    setContactToDelete(contactId);
  };

  const handleConfirmDelete = () => {
    if (!contactToDelete) return;
    deleteContact.mutate(contactToDelete, {
      onSuccess: () => {
        setContactToDelete(null);
      },
    });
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
    <PageLayout>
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
          <div className="bg-white rounded-xl border border-gray-100 shadow-sm overflow-hidden">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Osoba</TableHead>
                  <TableHead>Relacja</TableHead>
                  <TableHead>Telefon</TableHead>
                  <TableHead className="text-right">Akcje</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {data?.pages.map((page, i) => (
                  <React.Fragment key={i}>
                    {page.items.map((contact: ContactDto) => (
                      <TableRow key={contact.contactId}>
                        <TableCell>
                          <div className="text-label-large text-gray-900">{contact.displayName}</div>
                          {(contact.firstName || contact.lastName) && (
                            <div className="text-body-small text-gray-500">
                              {contact.firstName} {contact.lastName}
                            </div>
                          )}
                        </TableCell>
                        <TableCell className="text-gray-600">{contact.relationshipLabel || '-'}</TableCell>
                        <TableCell>
                          <a
                            href={`tel:${contact.phoneNumber}`}
                            className="inline-flex items-center text-primary-600 hover:text-primary-700 font-medium"
                          >
                            <Phone className="w-4 h-4 mr-2" />
                            {contact.phoneNumber}
                          </a>
                        </TableCell>
                        <TableCell className="text-right space-x-3">
                          <button
                            onClick={() => openModalForEdit(contact)}
                            className="text-gray-400 hover:text-primary-600 transition-colors"
                            title="Edytuj"
                          >
                            <Edit className="w-5 h-5 inline-block" />
                          </button>
                          <button
                            onClick={() => handleDelete(contact.contactId)}
                            className="text-gray-400 hover:text-red-600 transition-colors"
                            title="Usuń"
                          >
                            <Trash2 className="w-5 h-5 inline-block" />
                          </button>
                        </TableCell>
                      </TableRow>
                    ))}
                  </React.Fragment>
                ))}
                {data?.pages[0]?.items.length === 0 && (
                  <TableEmpty 
                    colSpan={4} 
                    title="Brak kontaktów" 
                    description="Brak przypisanych kontaktów." 
                  />
                )}
              </TableBody>
            </Table>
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

      <ConfirmDialog
        isOpen={Boolean(contactToDelete)}
        onClose={() => setContactToDelete(null)}
        onConfirm={handleConfirmDelete}
        title="Usuń kontakt"
        description="Czy na pewno chcesz usunąć ten kontakt?"
        confirmText="Usuń"
        cancelText="Anuluj"
        variant="danger"
        isLoading={deleteContact.isPending}
      />
    </PageLayout>
  );
}
