import React, { useState } from 'react';
import { useActiveSenior } from '../../contexts/ActiveSeniorContext';
import { useContacts, useContactSettings } from '../../hooks/queries/useContacts';
import {
  useCreateContact,
  useUpdateContact,
  useDeleteContact,
  useUpdateContactSettings,
} from '../../hooks/mutations/useContacts';
import { ContactModal } from './components/ContactModal';
import { ContactSettingsBanner } from './components/ContactSettingsBanner';
import { Button } from '../../components/ui/Button';
import { ConfirmDialog } from '../../components/ui/ConfirmDialog';
import { LoadMoreButton } from '../../components/ui/LoadMoreButton';
import { PageHeader } from '../../components/ui/PageHeader';
import { Card } from '../../components/ui/Card';
import { Badge } from '../../components/ui/Badge';
import { Spinner } from '../../components/ui/Spinner';
import { EmptyState } from '../../components/ui/EmptyState';
import { Table, TableHeader, TableBody, TableRow, TableHead, TableCell, TableEmpty } from '../../components/ui/Table';
import { TableRowActions, CardRowActions } from '../../components/ui/RowActions';
import type { ContactDto, SaveContactRequest } from '../../types/contacts.types';
import { Phone } from 'lucide-react';
import { ErrorState } from '../../components/ui/ErrorState';
import { PageLayout } from '../../components/layout/PageLayout';
import { NoSeniorSelectedState } from '../../components/layout/NoSeniorSelectedState';

export function ContactsContainer() {
  const { seniorId, isLoadingSeniors } = useActiveSenior();
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingContact, setEditingContact] = useState<ContactDto | null>(null);
  const [contactToDelete, setContactToDelete] = useState<ContactDto | null>(null);

  const { data, isLoading, isError, refetch, fetchNextPage, hasNextPage, isFetchingNextPage } = useContacts(seniorId);
  const { data: contactSettings, isLoading: isLoadingSettings } = useContactSettings(seniorId);
  const createContact = useCreateContact(seniorId!);
  const updateContact = useUpdateContact(seniorId!);
  const deleteContact = useDeleteContact(seniorId!);
  const updateContactSettings = useUpdateContactSettings(seniorId!);

  if (isLoadingSeniors) {
    return (
      <PageLayout>
        <div className="flex justify-center p-10">
          <Spinner size="lg" />
        </div>
      </PageLayout>
    );
  }

  if (!seniorId) {
    return (
      <PageLayout>
        <PageHeader
          title="Kontakty seniora"
          description="Zarządzaj książką adresową i numerami ICE swojego podopiecznego."
        />
        <NoSeniorSelectedState />
      </PageLayout>
    );
  }

  const handleSaveContact = (data: SaveContactRequest) => {
    if (editingContact) {
      updateContact.mutate(
        {
          contactId: editingContact.contactId,
          data,
          etag: editingContact.version,
        },
        {
          onSuccess: () => setIsModalOpen(false),
        }
      );
    } else {
      createContact.mutate(data, {
        onSuccess: () => setIsModalOpen(false),
      });
    }
  };

  const handleDelete = (contact: ContactDto) => {
    setContactToDelete(contact);
  };

  const handleConfirmDelete = () => {
    if (!contactToDelete) return;
    deleteContact.mutate(
      { contactId: contactToDelete.contactId, etag: contactToDelete.version },
      {
        onSuccess: () => {
          setContactToDelete(null);
        },
      }
    );
  };

  const handleToggleLock = (locked: boolean) => {
    if (!contactSettings) return;
    updateContactSettings.mutate({
      data: { seniorEditingLocked: locked },
      etag: contactSettings.version,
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

      <ContactSettingsBanner
        settings={contactSettings}
        isLoading={isLoadingSettings}
        isUpdating={updateContactSettings.isPending}
        onToggleLock={handleToggleLock}
      />

      {isLoading ? (
        <div className="flex justify-center p-8 sm:p-10">
          <Spinner />
        </div>
      ) : isError ? (
        <ErrorState description="Nie udało się pobrać listy kontaktów z serwera." onRetry={() => refetch()} className="py-10" />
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
                        <TableCell>
                          <TableRowActions
                            onEdit={() => openModalForEdit(contact)}
                            onDelete={() => handleDelete(contact)}
                          />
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

                      <CardRowActions
                        onEdit={() => openModalForEdit(contact)}
                        onDelete={() => handleDelete(contact)}
                      />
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
        isLoading={createContact.isPending || updateContact.isPending}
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
