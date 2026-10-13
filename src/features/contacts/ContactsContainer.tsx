import React, { useState } from 'react';
import { useActiveSenior } from '../../contexts/ActiveSeniorContext';
import { useContacts } from '../../hooks/queries/useContacts';
import { useCreateContact, useUpdateContact, useDeleteContact } from '../../hooks/mutations/useContacts';
import { ContactModal } from './components/ContactModal';
import { Button } from '../../components/ui/Button';
import { ConfirmDialog } from '../../components/ui/ConfirmDialog';
import { LoadMoreButton } from '../../components/ui/LoadMoreButton';
import { PageHeader } from '../../components/ui/PageHeader';
import { Card } from '../../components/ui/Card';
import { Badge } from '../../components/ui/Badge';
import { Spinner } from '../../components/ui/Spinner';
import { EmptyState } from '../../components/ui/EmptyState';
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
          <Button onClick={openModalForNew} className="w-full sm:w-auto">
            Dodaj kontakt
          </Button>
        }
      />

      {isLoading ? (
        <div className="flex justify-center p-8 sm:p-10">
          <Spinner />
        </div>
      ) : error ? (
        <div className="text-red-500 text-center py-6">Wystąpił błąd podczas pobierania kontaktów.</div>
      ) : (
        <>
          <Card className="hidden md:block overflow-hidden p-0">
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
                            className="text-gray-400 hover:text-primary-600 transition-colors cursor-pointer"
                            title="Edytuj"
                          >
                            <Edit className="w-5 h-5 inline-block" />
                          </button>
                          <button
                            onClick={() => handleDelete(contact.contactId)}
                            className="text-gray-400 hover:text-red-600 transition-colors cursor-pointer"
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
          </Card>

          <div className="flex flex-col gap-3 md:hidden">
            {data?.pages[0]?.items.length === 0 ? (
              <EmptyState 
                title="Brak kontaktów" 
                description="Brak przypisanych kontaktów."
                className="py-10"
              />
            ) : (
              data?.pages.map((page, i) => (
                <React.Fragment key={i}>
                  {page.items.map((contact: ContactDto) => (
                    <Card key={contact.contactId} className="p-4 shadow-xs">
                      <div className="flex items-start justify-between gap-3">
                        <div className="flex-1 min-w-0">
                          <div className="flex items-center gap-2 flex-wrap mb-1">
                            <h4 className="text-label-large font-bold text-gray-900 break-words">
                              {contact.displayName}
                            </h4>
                            {contact.relationshipLabel && (
                              <Badge variant="secondary" size="sm">
                                {contact.relationshipLabel}
                              </Badge>
                            )}
                          </div>

                          {(contact.firstName || contact.lastName) && (
                            <p className="text-body-small text-gray-500 mb-2">
                              {contact.firstName} {contact.lastName}
                            </p>
                          )}

                          <div className="mt-2">
                            <a
                              href={`tel:${contact.phoneNumber}`}
                              className="inline-flex items-center text-primary font-semibold text-label-medium gap-1.5 py-1 px-2.5 rounded-lg bg-primary/10 border border-primary/20 w-fit"
                            >
                              <Phone className="w-3.5 h-3.5" />
                              <span>{contact.phoneNumber}</span>
                            </a>
                          </div>
                        </div>
                      </div>

                      <div className="flex items-center justify-end gap-2 mt-3 pt-3 border-t border-gray-100">
                        <Button
                          variant="secondary"
                          size="sm"
                          leftIcon={<Edit className="w-4 h-4" />}
                          onClick={() => openModalForEdit(contact)}
                          className="flex-1 sm:flex-initial"
                        >
                          Edytuj
                        </Button>
                        <Button
                          variant="danger"
                          size="sm"
                          leftIcon={<Trash2 className="w-4 h-4" />}
                          onClick={() => handleDelete(contact.contactId)}
                          className="flex-1 sm:flex-initial"
                        >
                          Usuń
                        </Button>
                      </div>
                    </Card>
                  ))}
                </React.Fragment>
              ))
            )}
          </div>

          {hasNextPage && (
            <div className="mt-4 sm:mt-6 flex justify-center">
              <LoadMoreButton 
                onClick={() => fetchNextPage()} 
                isLoading={isFetchingNextPage} 
              />
            </div>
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
