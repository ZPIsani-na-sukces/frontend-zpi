import React, { useState } from 'react';
import { Modal } from '../../../components/ui/Modal';
import { Input } from '../../../components/ui/Input';
import { Button } from '../../../components/ui/Button';
import { Checkbox } from '../../../components/ui/Checkbox';
import type { GeoZoneDto, SaveGeoZoneRequest } from '../../../types/geozones.types';
import { MapContainer, TileLayer } from 'react-leaflet';
import { LocationPicker } from './LocationPicker';
import { DEFAULT_MAP_CENTER } from '../constants';

interface GeozoneModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSave: (data: SaveGeoZoneRequest) => void;
  initialData?: GeoZoneDto;
  isLoading?: boolean;
}

interface GeozoneFormProps {
  initialData?: GeoZoneDto;
  onClose: () => void;
  onSave: (data: SaveGeoZoneRequest) => void;
  isLoading?: boolean;
}

const getDefaultFormData = (): SaveGeoZoneRequest => ({
  name: '',
  center: { ...DEFAULT_MAP_CENTER },
  radiusMeters: 500,
  isActive: true,
  smsOnExitEnabled: true,
});

const GeozoneForm: React.FC<GeozoneFormProps> = ({
  initialData,
  onClose,
  onSave,
  isLoading,
}) => {
  const [formData, setFormData] = useState<SaveGeoZoneRequest>(() =>
    initialData
      ? {
          name: initialData.name,
          center: initialData.center,
          radiusMeters: initialData.radiusMeters,
          isActive: initialData.isActive,
          smsOnExitEnabled: initialData.smsOnExitEnabled,
        }
      : getDefaultFormData()
  );

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value, type, checked } = e.target;

    if (type === 'checkbox') {
      setFormData(prev => ({ ...prev, [name]: checked }));
    } else if (type === 'number') {
      setFormData(prev => ({ ...prev, [name]: Number(value) }));
    } else {
      setFormData(prev => ({ ...prev, [name]: value }));
    }
  };

  const handleLocationChange = (lat: number, lng: number) => {
    setFormData(prev => ({
      ...prev,
      center: { latitude: lat, longitude: lng },
    }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSave(formData);
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <Input
        label="Nazwa strefy *"
        name="name"
        value={formData.name}
        onChange={handleChange}
        placeholder="np. Dom, Park, Sklep"
        required
      />

      <Input
        label="Promień strefy (w metrach) *"
        name="radiusMeters"
        type="number"
        min={50}
        max={10000}
        value={formData.radiusMeters}
        onChange={handleChange}
        required
      />

      <div className="space-y-2">
        <label className="text-label-medium text-on-surface">Środek strefy na mapie (kliknij, aby zmienić)</label>
        <div className="h-44 sm:h-52 border border-black/10 rounded-lg overflow-hidden relative z-0">
          <MapContainer
            center={[formData.center.latitude, formData.center.longitude]}
            zoom={14}
            style={{ height: '100%', width: '100%', zIndex: 0 }}
          >
            <TileLayer
              attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
              url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
            />
            <LocationPicker
              position={formData.center}
              radius={formData.radiusMeters}
              onChange={handleLocationChange}
            />
          </MapContainer>
        </div>
        <p className="text-caption text-on-surface-variant">
          Obecnie wybrano: {formData.center.latitude.toFixed(4)}, {formData.center.longitude.toFixed(4)}
        </p>
      </div>

      <div className="pt-2">
        <Checkbox
          label="Wysyłaj powiadomienia SMS po opuszczeniu tej strefy"
          name="smsOnExitEnabled"
          checked={formData.smsOnExitEnabled}
          onChange={handleChange}
        />
      </div>

      {initialData && (
        <div>
          <Checkbox
            label="Strefa aktywna"
            name="isActive"
            checked={formData.isActive}
            onChange={handleChange}
          />
        </div>
      )}

      <div className="flex flex-col-reverse sm:flex-row justify-end gap-2 pt-4">
        <Button type="button" variant="secondary" onClick={onClose} className="w-full sm:w-auto">
          Anuluj
        </Button>
        <Button type="submit" disabled={isLoading} className="w-full sm:w-auto">
          Zapisz
        </Button>
      </div>
    </form>
  );
};

export const GeozoneModal: React.FC<GeozoneModalProps> = ({
  isOpen,
  onClose,
  onSave,
  initialData,
  isLoading,
}) => {
  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title={initialData ? 'Edytuj geostrefę' : 'Konfiguracja nowej geostrefy'}
    >
      {isOpen && (
        <GeozoneForm
          key={initialData?.zoneId ?? 'new'}
          initialData={initialData}
          onClose={onClose}
          onSave={onSave}
          isLoading={isLoading}
        />
      )}
    </Modal>
  );
};


