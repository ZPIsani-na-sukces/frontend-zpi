import type { Meta, StoryObj } from '@storybook/react'
import { useState } from 'react'
import { Modal } from '../../components/ui/Modal'
import { Button } from '../../components/ui/Button'

const meta: Meta<typeof Modal> = {
  title: 'UI/Modal',
  component: Modal,
  tags: ['autodocs'],
  argTypes: {
    isOpen: { control: 'boolean' },
    size: {
      control: 'select',
      options: ['sm', 'md', 'lg', 'xl'],
    },
  },
}

export default meta
type Story = StoryObj<typeof Modal>

const ModalWrapper = (args: any) => {
  const [isOpen, setIsOpen] = useState(false)
  return (
    <>
      <Button onClick={() => setIsOpen(true)}>Open Modal</Button>
      <Modal {...args} isOpen={isOpen} onClose={() => setIsOpen(false)} />
    </>
  )
}

export const Default: Story = {
  render: ModalWrapper,
  args: {
    title: 'Deactivate account',
    description: 'Are you sure you want to deactivate your account? All of your data will be permanently removed. This action cannot be undone.',
    children: (
      <div className="py-2">
        <p className="text-body-medium text-gray-700">
          Please confirm that you want to proceed with this action.
        </p>
      </div>
    ),
    footer: (
      <>
        <Button variant="secondary" onClick={() => {}}>Cancel</Button>
        <Button variant="danger" onClick={() => {}}>Deactivate</Button>
      </>
    ),
  },
}

export const Sizes: Story = {
  render: () => {
    const [openModal, setOpenModal] = useState<string | null>(null)
    return (
      <div className="flex gap-4">
        <Button onClick={() => setOpenModal('sm')}>Small</Button>
        <Button onClick={() => setOpenModal('md')}>Medium</Button>
        <Button onClick={() => setOpenModal('lg')}>Large</Button>
        <Button onClick={() => setOpenModal('xl')}>Extra Large</Button>
        
        {['sm', 'md', 'lg', 'xl'].map((size) => (
          <Modal
            key={size}
            isOpen={openModal === size}
            onClose={() => setOpenModal(null)}
            title={`${size.toUpperCase()} Modal`}
            size={size as any}
            footer={<Button onClick={() => setOpenModal(null)}>Close</Button>}
          >
            <p>This is a {size} modal.</p>
          </Modal>
        ))}
      </div>
    )
  },
}

export const WithoutFooter: Story = {
  render: ModalWrapper,
  args: {
    title: 'Information',
    children: (
      <div className="py-2">
        <p className="text-body-medium text-gray-700">
          This modal has no footer. You can close it using the X button in the top right corner, or by clicking outside or pressing Escape.
        </p>
      </div>
    ),
  },
}

export const AllStates: Story = {
  render: () => {
    return (
      <div className="p-4 border border-dashed text-center">
        <p>Modal states are best viewed individually as they overlay the screen.</p>
        <p>See Default, Sizes, and WithoutFooter stories.</p>
      </div>
    )
  },
}
