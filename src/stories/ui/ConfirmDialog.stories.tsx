import type { Meta, StoryObj } from '@storybook/react-vite'
import { useState } from 'react'
import { ConfirmDialog } from '../../components/ui/ConfirmDialog'
import { Button } from '../../components/ui/Button'

const meta: Meta<typeof ConfirmDialog> = {
  title: 'UI/ConfirmDialog',
  component: ConfirmDialog,
  tags: ['autodocs'],
  argTypes: {
    isOpen: { control: 'boolean' },
    variant: {
      control: 'select',
      options: ['danger', 'primary', 'secondary', 'text'],
    },
    size: {
      control: 'select',
      options: ['sm', 'md', 'lg', 'xl'],
    },
    isLoading: { control: 'boolean' },
  },
}

export default meta
type Story = StoryObj<typeof ConfirmDialog>

const ConfirmDialogWrapper = (args: React.ComponentProps<typeof ConfirmDialog>) => {
  const [isOpen, setIsOpen] = useState(false)
  return (
    <>
      <Button onClick={() => setIsOpen(true)}>Otwórz dialog</Button>
      <ConfirmDialog
        {...args}
        isOpen={isOpen}
        onClose={() => setIsOpen(false)}
        onConfirm={() => setIsOpen(false)}
      />
    </>
  )
}

export const Default: Story = {
  render: ConfirmDialogWrapper,
  args: {
    title: 'Usuń element',
    description: 'Czy na pewno chcesz usunąć ten element? Tej operacji nie można cofnąć.',
    confirmText: 'Usuń',
    cancelText: 'Anuluj',
    variant: 'danger',
  },
}

export const Loading: Story = {
  render: ConfirmDialogWrapper,
  args: {
    title: 'Usuń element',
    description: 'Operacja jest w toku...',
    confirmText: 'Usuń',
    cancelText: 'Anuluj',
    variant: 'danger',
    isLoading: true,
  },
}

export const CustomContent: Story = {
  render: ConfirmDialogWrapper,
  args: {
    title: 'Potwierdź zmianę statusu',
    confirmText: 'Zapisz',
    cancelText: 'Anuluj',
    variant: 'primary',
    children: (
      <div className="space-y-2">
        <p className="text-body-medium text-on-surface">Czy na pewno chcesz zatwierdzić tę zmianę?</p>
        <p className="text-body-small text-on-surface-variant">Zmiana wpłynie na harmonogram zadań seniora.</p>
      </div>
    ),
  },
}
