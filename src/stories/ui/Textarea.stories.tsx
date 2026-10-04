import type { Meta, StoryObj } from '@storybook/react'
import { Textarea } from '../../components/ui/Textarea'

const meta: Meta<typeof Textarea> = {
  title: 'UI/Textarea',
  component: Textarea,
  tags: ['autodocs'],
  argTypes: {
    disabled: { control: 'boolean' },
    readOnly: { control: 'boolean' },
    isSuccess: { control: 'boolean' },
    rows: { control: 'number' },
  },
}

export default meta
type Story = StoryObj<typeof Textarea>

export const Default: Story = {
  args: {
    label: 'Description',
    placeholder: 'Enter a detailed description...',
  },
}

export const WithHelperText: Story = {
  args: {
    label: 'Feedback',
    placeholder: 'Tell us what you think...',
    helperText: 'Your feedback helps us improve our services.',
  },
}

export const ErrorState: Story = {
  args: {
    label: 'Bio',
    placeholder: 'Write something about yourself...',
    errorText: 'Bio cannot contain profanity.',
    defaultValue: 'Some inappropriate text...',
  },
}

export const SuccessState: Story = {
  args: {
    label: 'Comments',
    placeholder: 'Leave a comment...',
    isSuccess: true,
    successText: 'Changes saved successfully!',
    defaultValue: 'Looks good to me.',
  },
}

export const Disabled: Story = {
  args: {
    label: 'Notes',
    placeholder: 'Add some notes...',
    disabled: true,
    defaultValue: 'These are some old notes that cannot be edited anymore.',
  },
}

export const ReadOnly: Story = {
  args: {
    label: 'Terms of Service',
    readOnly: true,
    defaultValue: '1. You must not use our service for any illegal activities.\n2. We reserve the right to terminate accounts.',
    rows: 6,
  },
}

export const WithCharacterCount: Story = {
  args: {
    label: 'Summary',
    placeholder: 'Summarize the document in 150 characters or less...',
    showCharacterCount: true,
    maxLength: 150,
  },
}

export const OptionalField: Story = {
  args: {
    label: 'Additional Information',
    placeholder: 'Any other details we should know?',
    optionalTag: 'Optional',
    rows: 3,
  },
}

export const AllStates: Story = {
  render: () => (
    <div className="flex flex-col gap-4 max-w-md">
      <Textarea label="Default" placeholder="Placeholder..." />
      <Textarea label="Error" defaultValue="Invalid" errorText="Error message" />
      <Textarea label="Success" defaultValue="Valid" isSuccess successText="Success message" />
      <Textarea label="Disabled" defaultValue="Disabled" disabled />
      <Textarea label="Read Only" defaultValue="Read Only" readOnly />
    </div>
  ),
}
