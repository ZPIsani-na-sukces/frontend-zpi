import type { Meta, StoryObj } from '@storybook/react'
import { Button } from '../../components/ui/Button'
import { ArrowRight, Trash2 } from 'lucide-react'

const meta: Meta<typeof Button> = {
  title: 'UI/Button',
  component: Button,
  tags: ['autodocs'],
  argTypes: {
    variant: {
      control: 'select',
      options: ['primary', 'secondary', 'text', 'danger'],
    },
    size: {
      control: 'select',
      options: ['sm', 'md', 'lg'],
    },
    disabled: {
      control: 'boolean',
    },
    isLoading: {
      control: 'boolean',
    },
  },
}

export default meta
type Story = StoryObj<typeof Button>

export const Primary: Story = {
  args: {
    children: 'Primary Button',
    variant: 'primary',
  },
}

export const Secondary: Story = {
  args: {
    children: 'Secondary Button',
    variant: 'secondary',
  },
}

export const Text: Story = {
  args: {
    children: 'Text Button',
    variant: 'text',
  },
}

export const Danger: Story = {
  args: {
    children: 'Danger Button',
    variant: 'danger',
  },
}

export const Small: Story = {
  args: {
    children: 'Small Button',
    size: 'sm',
  },
}

export const Large: Story = {
  args: {
    children: 'Large Button',
    size: 'lg',
  },
}

export const Disabled: Story = {
  args: {
    children: 'Disabled Button',
    disabled: true,
  },
}

export const Loading: Story = {
  args: {
    children: 'Loading Button',
    isLoading: true,
  },
}

export const WithLeftIcon: Story = {
  args: {
    children: 'Delete',
    variant: 'danger',
    leftIcon: <Trash2 className="w-5 h-5" />,
  },
}

export const WithRightIcon: Story = {
  args: {
    children: 'Continue',
    rightIcon: <ArrowRight className="w-5 h-5" />,
  },
}

export const LoadingWithIcon: Story = {
  args: {
    children: 'Loading...',
    isLoading: true,
    rightIcon: <ArrowRight className="w-5 h-5" />,
  },
}

export const AllVariants: Story = {
  render: () => (
    <div className="flex flex-col gap-4">
      <div className="flex gap-4 items-center">
        <Button variant="primary">Primary</Button>
        <Button variant="secondary">Secondary</Button>
        <Button variant="text">Text</Button>
        <Button variant="danger">Danger</Button>
      </div>
      <div className="flex gap-4 items-center">
        <Button variant="primary" disabled>Primary Disabled</Button>
        <Button variant="secondary" disabled>Secondary Disabled</Button>
        <Button variant="text" disabled>Text Disabled</Button>
        <Button variant="danger" disabled>Danger Disabled</Button>
      </div>
      <div className="flex gap-4 items-center">
        <Button size="sm">Small</Button>
        <Button size="md">Medium</Button>
        <Button size="lg">Large</Button>
      </div>
      <div className="flex gap-4 items-center">
        <Button isLoading>Loading</Button>
        <Button leftIcon={<Trash2 className="w-4 h-4" />}>Left Icon</Button>
        <Button rightIcon={<ArrowRight className="w-4 h-4" />}>Right Icon</Button>
      </div>
    </div>
  ),
}
