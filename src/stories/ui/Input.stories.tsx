import type { Meta, StoryObj } from '@storybook/react'
import { Input } from '../../components/ui/Input'
import { Search, Mail } from 'lucide-react'

const meta: Meta<typeof Input> = {
  title: 'UI/Input',
  component: Input,
  tags: ['autodocs'],
  argTypes: {
    type: {
      control: 'select',
      options: ['text', 'password', 'email', 'number'],
    },
    disabled: {
      control: 'boolean',
    },
    readOnly: {
      control: 'boolean',
    },
    isSuccess: {
      control: 'boolean',
    },
  },
}

export default meta
type Story = StoryObj<typeof Input>

export const Primary: Story = {
  args: {
    label: 'Username',
    placeholder: 'Enter your username',
    helperText: 'This will be your public display name.',
  },
}

export const WithIcons: Story = {
  args: {
    label: 'Search',
    placeholder: 'Search for anything...',
    leftIcon: <Search className="w-5 h-5" />,
    rightIcon: <Mail className="w-5 h-5" />,
  },
}

export const Password: Story = {
  args: {
    label: 'Password',
    type: 'password',
    placeholder: 'Enter your password',
  },
}

export const ErrorState: Story = {
  args: {
    label: 'Email Address',
    type: 'email',
    placeholder: 'Enter your email',
    errorText: 'Please enter a valid email address.',
    defaultValue: 'invalid-email',
  },
}

export const SuccessState: Story = {
  args: {
    label: 'Username',
    placeholder: 'Choose a username',
    successText: 'Username is available!',
    isSuccess: true,
    defaultValue: 'awesome_user',
  },
}

export const WithCharacterCount: Story = {
  args: {
    label: 'Bio',
    placeholder: 'Tell us about yourself',
    showCharacterCount: true,
    maxLength: 100,
    defaultValue: 'I am a software engineer.',
  },
}

export const Disabled: Story = {
  args: {
    label: 'Disabled Input',
    disabled: true,
    placeholder: 'You cannot type here',
    defaultValue: 'Disabled value',
  },
}

export const ReadOnly: Story = {
  args: {
    label: 'Read Only Input',
    readOnly: true,
    defaultValue: 'Read only value',
  },
}

export const AllStates: Story = {
  render: () => (
    <div className="flex flex-col gap-4 max-w-md">
      <Input label="Default" placeholder="Placeholder" />
      <Input label="Error" defaultValue="Invalid" errorText="Error message" />
      <Input label="Success" defaultValue="Valid" isSuccess successText="Success message" />
      <Input label="Disabled" defaultValue="Disabled" disabled />
      <Input label="Read Only" defaultValue="Read Only" readOnly />
      <Input label="With Character Count" showCharacterCount maxLength={100} defaultValue="Hello" />
    </div>
  ),
}
