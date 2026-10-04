import type { Meta, StoryObj } from '@storybook/react'
import { Checkbox } from '../../components/ui/Checkbox'

const meta: Meta<typeof Checkbox> = {
  title: 'UI/Checkbox',
  component: Checkbox,
  tags: ['autodocs'],
  argTypes: {
    disabled: {
      control: 'boolean',
    },
    errorText: {
      control: 'text',
    },
  },
}

export default meta
type Story = StoryObj<typeof Checkbox>

export const Default: Story = {
  args: {
    label: 'Accept terms and conditions',
  },
}

export const Checked: Story = {
  args: {
    label: 'Subscribe to newsletter',
    defaultChecked: true,
  },
}

export const WithDescription: Story = {
  args: {
    label: 'Enable notifications',
    description: 'You will receive a notification when someone messages you.',
    defaultChecked: true,
  },
}

export const ErrorState: Story = {
  args: {
    label: 'Accept privacy policy',
    errorText: 'You must accept the privacy policy to continue.',
  },
}

export const Disabled: Story = {
  args: {
    label: 'Disabled option',
    disabled: true,
  },
}

export const DisabledChecked: Story = {
  args: {
    label: 'Disabled checked option',
    disabled: true,
    defaultChecked: true,
    description: 'This option is checked but cannot be changed.',
  },
}

export const AllStates: Story = {
  render: () => (
    <div className="flex flex-col gap-4">
      <Checkbox label="Default" />
      <Checkbox label="Checked" defaultChecked />
      <Checkbox label="With Description" description="This is a description" defaultChecked />
      <Checkbox label="Error State" errorText="This is an error" />
      <Checkbox label="Disabled" disabled />
      <Checkbox label="Disabled Checked" disabled defaultChecked />
    </div>
  ),
}
