import type { Meta, StoryObj } from '@storybook/react-vite'
import { Badge } from '../../components/ui/Badge'
import { CheckCircle2 } from 'lucide-react'

const meta: Meta<typeof Badge> = {
  title: 'UI/Badge',
  component: Badge,
  tags: ['autodocs'],
  argTypes: {
    variant: {
      control: 'select',
      options: ['primary', 'secondary', 'success', 'warning', 'error', 'neutral'],
    },
    size: {
      control: 'select',
      options: ['sm', 'md'],
    },
    children: {
      control: 'text',
    },
  },
}

export default meta
type Story = StoryObj<typeof Badge>

export const Primary: Story = {
  args: {
    children: 'Badge Text',
    variant: 'primary',
  },
}

export const Secondary: Story = {
  args: {
    children: 'Secondary',
    variant: 'secondary',
  },
}

export const Success: Story = {
  args: {
    children: 'Success',
    variant: 'success',
  },
}

export const Warning: Story = {
  args: {
    children: 'Warning',
    variant: 'warning',
  },
}

export const ErrorBadge: Story = {
  args: {
    children: 'Error',
    variant: 'error',
  },
}

export const Neutral: Story = {
  args: {
    children: 'Neutral',
    variant: 'neutral',
  },
}

export const WithIcon: Story = {
  args: {
    children: 'Completed',
    variant: 'success',
    icon: <CheckCircle2 className="w-4 h-4" />,
  },
}

export const Small: Story = {
  args: {
    children: 'Small Badge',
    size: 'sm',
  },
}

export const AllStates: Story = {
  render: () => (
    <div className="flex flex-col gap-4">
      <div className="flex gap-4 items-center">
        <Badge variant="primary">Primary</Badge>
        <Badge variant="secondary">Secondary</Badge>
        <Badge variant="success">Success</Badge>
        <Badge variant="warning">Warning</Badge>
        <Badge variant="error">Error</Badge>
        <Badge variant="neutral">Neutral</Badge>
      </div>
      <div className="flex gap-4 items-center">
        <Badge size="sm">Small</Badge>
        <Badge size="md">Medium</Badge>
        <Badge variant="success" icon={<CheckCircle2 className="w-4 h-4" />}>With Icon</Badge>
      </div>
    </div>
  ),
}
