import type { Meta, StoryObj } from '@storybook/react'
import { LoadMoreButton } from '../../components/ui/LoadMoreButton'

const meta: Meta<typeof LoadMoreButton> = {
  title: 'UI/LoadMoreButton',
  component: LoadMoreButton,
  tags: ['autodocs'],
  argTypes: {
    onClick: { action: 'clicked' },
    disabled: {
      control: 'boolean',
    },
    isLoading: {
      control: 'boolean',
    },
    label: {
      control: 'text',
    },
    loadingLabel: {
      control: 'text',
    },
  },
}

export default meta
type Story = StoryObj<typeof LoadMoreButton>

export const Default: Story = {
  args: {
    label: 'Pokaż więcej',
    loadingLabel: 'Ładowanie...',
  },
}

export const Loading: Story = {
  args: {
    isLoading: true,
    label: 'Pokaż więcej',
    loadingLabel: 'Ładowanie...',
  },
}

export const Disabled: Story = {
  args: {
    disabled: true,
    label: 'Pokaż więcej',
  },
}

export const AllStates: Story = {
  render: () => (
    <div className="flex flex-col gap-4">
      <LoadMoreButton label="Default" onClick={() => {}} />
      <LoadMoreButton label="Loading" isLoading onClick={() => {}} />
      <LoadMoreButton label="Disabled" disabled onClick={() => {}} />
    </div>
  ),
}
