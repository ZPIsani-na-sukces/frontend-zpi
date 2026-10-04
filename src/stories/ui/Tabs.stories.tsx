import type { Meta, StoryObj } from '@storybook/react'
import { useState } from 'react'
import { Tabs } from '../../components/ui/Tabs'

const meta: Meta<typeof Tabs> = {
  title: 'UI/Tabs',
  component: Tabs,
  tags: ['autodocs'],
}

export default meta
type Story = StoryObj<typeof Tabs>

const InteractiveTabs = (args: any) => {
  const [activeTab, setActiveTab] = useState(args.activeTab || args.tabs[0].id)
  return <Tabs {...args} activeTab={activeTab} onChange={setActiveTab} />
}

export const Default: Story = {
  render: InteractiveTabs,
  args: {
    tabs: [
      { id: 'all', label: 'All' },
      { id: 'active', label: 'Active' },
      { id: 'completed', label: 'Completed' },
    ],
    activeTab: 'all',
  },
}

export const ManyTabs: Story = {
  render: InteractiveTabs,
  args: {
    tabs: [
      { id: '1', label: 'Dashboard' },
      { id: '2', label: 'Users' },
      { id: '3', label: 'Settings' },
      { id: '4', label: 'Billing' },
      { id: '5', label: 'Notifications' },
    ],
    activeTab: '1',
  },
}

export const AllStates: Story = {
  render: () => (
    <div className="flex flex-col gap-8">
      <Tabs tabs={[{ id: '1', label: 'Tab 1' }, { id: '2', label: 'Tab 2' }]} activeTab="1" onChange={() => {}} />
      <Tabs tabs={[{ id: '1', label: 'Many 1' }, { id: '2', label: 'Many 2' }, { id: '3', label: 'Many 3' }]} activeTab="2" onChange={() => {}} />
    </div>
  ),
}
