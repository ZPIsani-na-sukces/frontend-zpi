import type { Meta, StoryObj } from '@storybook/react'
import { Select } from '../../components/ui/Select'

const meta: Meta<typeof Select> = {
  title: 'UI/Select',
  component: Select,
  tags: ['autodocs'],
  argTypes: {
    disabled: {
      control: 'boolean',
    },
    isSuccess: {
      control: 'boolean',
    },
  },
}

export default meta
type Story = StoryObj<typeof Select>

const sampleOptions = [
  { value: 'apple', label: 'Apple' },
  { value: 'banana', label: 'Banana' },
  { value: 'orange', label: 'Orange' },
  { value: 'grape', label: 'Grape', disabled: true },
]

export const Primary: Story = {
  args: {
    label: 'Favorite Fruit',
    placeholder: 'Select a fruit',
    options: sampleOptions,
    helperText: 'Choose the fruit you like the most.',
  },
}

export const ErrorState: Story = {
  args: {
    label: 'Favorite Fruit',
    placeholder: 'Select a fruit',
    options: sampleOptions,
    errorText: 'Please select a valid fruit.',
  },
}

export const SuccessState: Story = {
  args: {
    label: 'Favorite Fruit',
    placeholder: 'Select a fruit',
    options: sampleOptions,
    successText: 'Great choice!',
    isSuccess: true,
    defaultValue: 'banana',
  },
}

export const Disabled: Story = {
  args: {
    label: 'Disabled Select',
    placeholder: 'Cannot select',
    options: sampleOptions,
    disabled: true,
  },
}

export const WithOptionalTag: Story = {
  args: {
    label: 'Additional Comments',
    placeholder: 'Select an option',
    options: sampleOptions,
    optionalTag: 'Optional',
  },
}
