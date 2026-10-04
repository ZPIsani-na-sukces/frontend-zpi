import type { Meta, StoryObj } from '@storybook/react'
import { PageHeader } from '../../components/ui/PageHeader'
import { Button } from '../../components/ui/Button'
import { Plus } from 'lucide-react'

const meta: Meta<typeof PageHeader> = {
  title: 'UI/PageHeader',
  component: PageHeader,
  tags: ['autodocs'],
}

export default meta
type Story = StoryObj<typeof PageHeader>

export const Default: Story = {
  args: {
    title: 'Dashboard',
    description: 'Welcome back! Here is an overview of your activity.',
  },
}

export const TitleOnly: Story = {
  args: {
    title: 'Settings',
  },
}

export const WithAction: Story = {
  args: {
    title: 'Users',
    description: 'Manage users, roles and permissions in your organization.',
    action: (
      <Button leftIcon={<Plus className="w-5 h-5" />}>
        Add User
      </Button>
    ),
  },
}

export const LongDescription: Story = {
  args: {
    title: 'Geozones',
    description: 'Create and manage geographical zones. You can draw polygons on the map and set up alerts when tracking devices enter or leave specific areas.',
    action: (
      <Button variant="secondary">
        Export Data
      </Button>
    ),
  },
}

export const AllStates: Story = {
  render: () => (
    <div className="flex flex-col gap-8 bg-surface p-4">
      <PageHeader title="Default Header" description="This is a default page header." />
      <PageHeader title="Title Only" />
      <PageHeader 
        title="With Action" 
        description="Header with an action button." 
        action={<Button>Action</Button>} 
      />
    </div>
  ),
}
