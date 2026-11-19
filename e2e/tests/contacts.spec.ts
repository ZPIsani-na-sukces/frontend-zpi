import { expect, test } from '@playwright/test'
import { buildContact } from '../data/contacts.data'
import { ContactsPage } from '../pages/contacts.page'
import { login } from '../support/auth'

test.describe('Kontakty', () => {
  //KFO7
  test('tworzy, edytuje i usuwa kontakt', async ({ page }) => {
    await login(page)

    const contactsPage = new ContactsPage(page)
    await contactsPage.open()

    const contact = buildContact()
    await contactsPage.create(contact)
    await expect(contactsPage.row(contact.displayName)).toContainText(contact.phoneNumber)

    const updated = buildContact({ relationshipLabel: 'Sąsiad' })
    await contactsPage.edit(contact.displayName, updated)
    await expect(contactsPage.row(contact.displayName)).toHaveCount(0)
    await expect(contactsPage.row(updated.displayName)).toContainText(updated.relationshipLabel)

    await contactsPage.remove(updated.displayName)
    await expect(contactsPage.row(updated.displayName)).toHaveCount(0)
  })
})
