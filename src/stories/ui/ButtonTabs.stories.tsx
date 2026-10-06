import type { Meta, StoryObj } from '@storybook/react-vite';
import { useState } from 'react';
import { MapPin, Home, CalendarClock, ListTodo } from 'lucide-react';
import { ButtonTabs, type ButtonTab, type ButtonTabsProps } from '../../components/ui/ButtonTabs';

const meta: Meta<typeof ButtonTabs> = {
  title: 'UI/ButtonTabs',
  component: ButtonTabs,
  tags: ['autodocs'],
};

export default meta;
type Story = StoryObj<typeof ButtonTabs>;

const InteractiveButtonTabs = (args: ButtonTabsProps) => {
  const [activeTab, setActiveTab] = useState(args.activeTab || args.tabs[0]?.id);
  return <ButtonTabs {...args} activeTab={activeTab} onChange={setActiveTab} />;
};

export const Default: Story = {
  render: InteractiveButtonTabs,
  args: {
    tabs: [
      { id: 'geozones', label: 'Geostrefy', icon: <MapPin className="w-5 h-5" /> },
      { id: 'home', label: 'Adres domowy', icon: <Home className="w-5 h-5" /> },
    ] as ButtonTab[],
    activeTab: 'geozones',
  },
};

export const RoutinesView: Story = {
  render: InteractiveButtonTabs,
  args: {
    tabs: [
      { id: 'live', label: 'Realizacja zadań', icon: <CalendarClock className="w-5 h-5" /> },
      { id: 'list', label: 'Zasady realizacji zadań seniora', icon: <ListTodo className="w-5 h-5" /> },
    ] as ButtonTab[],
    activeTab: 'live',
  },
};
