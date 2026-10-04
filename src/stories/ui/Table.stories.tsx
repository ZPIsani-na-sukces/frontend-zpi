import type { Meta, StoryObj } from '@storybook/react';
import { Table, TableHeader, TableBody, TableRow, TableHead, TableCell, TableEmpty } from '../../components/ui/Table';
import { Edit, Trash2, CalendarDays } from 'lucide-react';
const meta = {
  title: 'UI/Table',
  component: Table,
  parameters: {
    layout: 'padded',
  },
} satisfies Meta<typeof Table>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  render: () => (
    <div className="border border-gray-200 rounded-xl overflow-hidden bg-white shadow-sm">
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead>Zadanie</TableHead>
            <TableHead>Typ</TableHead>
            <TableHead>Godzina</TableHead>
            <TableHead className="text-right">Akcje</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          <TableRow>
            <TableCell>
              <div className="font-semibold text-gray-900">Poranne leki</div>
              <div className="text-body-small text-gray-500">Przed śniadaniem</div>
            </TableCell>
            <TableCell className="font-medium">Leki</TableCell>
            <TableCell className="font-medium">08:00</TableCell>
            <TableCell className="text-right space-x-3">
              <button className="text-gray-400 hover:text-primary-600 transition-colors">
                <Edit className="w-5 h-5 inline-block" />
              </button>
              <button className="text-gray-400 hover:text-red-600 transition-colors">
                <Trash2 className="w-5 h-5 inline-block" />
              </button>
            </TableCell>
          </TableRow>
          <TableRow>
            <TableCell>
              <div className="font-semibold text-gray-900">Obiad</div>
              <div className="text-body-small text-gray-500">Zupa i drugie danie</div>
            </TableCell>
            <TableCell className="font-medium">Posiłki</TableCell>
            <TableCell className="font-medium">13:30</TableCell>
            <TableCell className="text-right space-x-3">
              <button className="text-gray-400 hover:text-primary-600 transition-colors">
                <Edit className="w-5 h-5 inline-block" />
              </button>
              <button className="text-gray-400 hover:text-red-600 transition-colors">
                <Trash2 className="w-5 h-5 inline-block" />
              </button>
            </TableCell>
          </TableRow>
        </TableBody>
      </Table>
    </div>
  ),
};

export const EmptyState: Story = {
  render: () => (
    <div className="border border-gray-200 rounded-xl overflow-hidden bg-white shadow-sm">
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead>Osoba</TableHead>
            <TableHead>Relacja</TableHead>
            <TableHead>Telefon</TableHead>
            <TableHead className="text-right">Akcje</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          <TableEmpty 
            colSpan={4} 
            title="Brak przypisanych kontaktów" 
            description="Dodaj nowy kontakt, aby się tutaj pojawił."
            icon={<CalendarDays className="w-12 h-12" />}
          />
        </TableBody>
      </Table>
    </div>
  ),
};

export const AllStates: Story = {
  render: () => (
    <div className="flex flex-col gap-8">
      <div className="border rounded-xl">
        <Table>
          <TableHeader>
            <TableRow><TableHead>Header 1</TableHead><TableHead>Header 2</TableHead></TableRow>
          </TableHeader>
          <TableBody>
            <TableRow><TableCell>Cell 1</TableCell><TableCell>Cell 2</TableCell></TableRow>
          </TableBody>
        </Table>
      </div>
      <div className="border rounded-xl">
        <Table>
          <TableHeader>
            <TableRow><TableHead>Header 1</TableHead><TableHead>Header 2</TableHead></TableRow>
          </TableHeader>
          <TableBody>
            <TableEmpty colSpan={2} title="Empty State" description="No data available" />
          </TableBody>
        </Table>
      </div>
    </div>
  ),
}
