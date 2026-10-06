import type { Meta, StoryObj } from '@storybook/react-vite'
import { Spinner } from '../../components/ui/Spinner'

const meta: Meta<typeof Spinner> = {
  title: 'UI/Spinner',
  component: Spinner,
  tags: ['autodocs'],
  argTypes: {
    size: {
      control: 'select',
      options: ['xs', 'sm', 'md', 'lg', 'xl'],
    },
    variant: {
      control: 'select',
      options: ['primary', 'secondary', 'warning', 'error', 'success', 'neutral', 'white', 'current'],
    },
    label: {
      control: 'text',
    },
  },
}

export default meta
type Story = StoryObj<typeof Spinner>

export const Default: Story = {
  args: {
    size: 'md',
    variant: 'primary',
  },
}

export const Warning: Story = {
  args: {
    size: 'md',
    variant: 'warning',
  },
}

export const Small: Story = {
  args: {
    size: 'sm',
  },
}

export const Large: Story = {
  args: {
    size: 'lg',
  },
}

export const AllSizes: Story = {
  render: () => (
    <div className="flex items-center gap-6">
      <Spinner size="xs" />
      <Spinner size="sm" />
      <Spinner size="md" />
      <Spinner size="lg" />
      <Spinner size="xl" />
    </div>
  ),
}

export const AllVariants: Story = {
  render: () => (
    <div className="flex items-center gap-6">
      <Spinner variant="primary" />
      <Spinner variant="secondary" />
      <Spinner variant="warning" />
      <Spinner variant="success" />
      <Spinner variant="error" />
      <Spinner variant="neutral" />
    </div>
  ),
}
