import type { Meta, StoryObj } from '@storybook/react'
import { Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter } from '../../components/ui/Card'
import { Button } from '../../components/ui/Button'

const meta: Meta<typeof Card> = {
  title: 'UI/Card',
  component: Card,
  tags: ['autodocs'],
  argTypes: {
    shadow: {
      control: 'select',
      options: ['none', 'xs', 'sm', 'md', 'lg', 'xl'],
    },
    bordered: {
      control: 'boolean',
    },
  },
}

export default meta
type Story = StoryObj<typeof Card>

export const Primary: Story = {
  render: (args) => (
    <Card className="w-[350px]" {...args}>
      <CardHeader>
        <CardTitle>Create project</CardTitle>
        <CardDescription>Deploy your new project in one-click.</CardDescription>
      </CardHeader>
      <CardContent>
        <p className="text-body-medium text-gray-700">
          This is the main content area of the card. You can place any form elements, text, or images here.
        </p>
      </CardContent>
      <CardFooter className="flex justify-between">
        <Button variant="secondary">Cancel</Button>
        <Button>Deploy</Button>
      </CardFooter>
    </Card>
  ),
  args: {
    shadow: 'sm',
    bordered: true,
  },
}

export const WithoutBorder: Story = {
  render: (args) => (
    <Card className="w-[350px]" {...args}>
      <CardHeader>
        <CardTitle>No Border Card</CardTitle>
      </CardHeader>
      <CardContent>
        <p className="text-body-medium">This card relies only on shadow for elevation.</p>
      </CardContent>
    </Card>
  ),
  args: {
    shadow: 'md',
    bordered: false,
  },
}

export const StrongShadow: Story = {
  render: (args) => (
    <Card className="w-[350px]" {...args}>
      <CardHeader>
        <CardTitle>Elevated Card</CardTitle>
      </CardHeader>
      <CardContent>
        <p className="text-body-medium">This card uses a stronger shadow (lg).</p>
      </CardContent>
    </Card>
  ),
  args: {
    shadow: 'lg',
    bordered: true,
  },
}
