import type { Meta, StoryObj } from '@storybook/react-vite'
import { EmptyState } from '../../components/ui/EmptyState'
import { Button } from '../../components/ui/Button'
import { Calendar, Inbox, Users } from 'lucide-react'

const meta: Meta<typeof EmptyState> = {
  title: 'UI/EmptyState',
  component: EmptyState,
  tags: ['autodocs'],
  argTypes: {
    title: {
      control: 'text',
    },
    description: {
      control: 'text',
    },
  },
}

export default meta
type Story = StoryObj<typeof EmptyState>

export const Default: Story = {
  args: {
    title: 'Brak danych',
    description: 'Nie znaleziono żadnych elementów do wyświetlenia.',
  },
}

export const WithIcon: Story = {
  args: {
    icon: <Inbox className="w-10 h-10" />,
    title: 'Brak wiadomości',
    description: 'Twoja skrzynka odbiorcza jest aktualnie pusta.',
  },
}

export const OnlyDescription: Story = {
  args: {
    icon: <Users className="w-10 h-10" />,
    description: 'Nie masz jeszcze połączonych seniorów.',
  },
}

export const WithAction: Story = {
  args: {
    icon: <Calendar className="w-10 h-10" />,
    title: 'Brak zaplanowanych zadań',
    description: 'Utwórz pierwsze zadanie, aby pojawiło się w harmonogramie.',
    action: <Button size="sm">Dodaj zadanie</Button>,
  },
}
