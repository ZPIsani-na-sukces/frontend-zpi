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
  isLoading: boolean;
}

const GEOZONE_FORM_ID = 'geozone-form';

const getDefaultFormData = (): SaveGeoZoneRequest => ({
  name: '',
  center: { ...DEFAULT_MAP_CENTER },
  radiusMeters: 500,
  isActive: true,
  smsOnExitEnabled: true,
});

const GeozoneModalContent: React.FC<GeozoneModalProps> = ({
  isOpen,
  onClose,
  onSave,
  initialData,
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

  const canSave = Boolean(
    formData.name.trim() &&
      Number.isFinite(formData.radiusMeters) &&
      formData.radiusMeters >= 50 &&
      formData.radiusMeters <= 10000 &&
      Number.isFinite(formData.center.latitude) &&
      Number.isFinite(formData.center.longitude)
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
    if (!canSave) return;
    onSave({
      ...formData,
      name: formData.name.trim(),
    });
  };

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      size="full"
      footer={
        <>
          <Button
            type="button"
            variant="secondary"
            onClick={onClose}
            disabled={isLoading}
            className="flex-1 sm:flex-none"
          >
            Anuluj
          </Button>
          <Button
            type="submit"
            form={GEOZONE_FORM_ID}
            isLoading={isLoading}
            disabled={!canSave}
            className="flex-1 sm:flex-none"
          >
            Zapisz
          </Button>
        </>
      }
      title={initialData ? 'Edytuj geostrefę' : 'Konfiguracja nowej geostrefy'}
    >
      <form id={GEOZONE_FORM_ID} onSubmit={handleSubmit} className="flex flex-col lg:flex-row lg:h-full">
        <div className="flex flex-col lg:w-[400px] lg:shrink-0 lg:border-r border-input-border-subtle/60 lg:overflow-y-auto order-2 lg:order-1">
          <div className="space-y-4 p-4 sm:p-6 flex-1">
            <Input
              label="Nazwa strefy"
              name="name"
              value={formData.name}
              onChange={handleChange}
              placeholder="np. Dom, Park, Sklep"
              required
            />

            <Input
              label="Promień strefy (w metrach)"
              name="radiusMeters"
              type="number"
              min={50}
              max={10000}
              value={formData.radiusMeters}
              onChange={handleChange}
              required
            />

            <p className="text-caption text-on-surface-variant">
              Kliknij na mapie, aby ustawić środek strefy. Obecnie wybrano: {formData.center.latitude.toFixed(4)}, {formData.center.longitude.toFixed(4)}
            </p>

            <Checkbox
              label="Wysyłaj SMS przy wejściu do bezpiecznego obszaru i wyjściu z niego"
              name="smsOnExitEnabled"
              checked={formData.smsOnExitEnabled}
              onChange={handleChange}
            />

            {initialData && (
              <Checkbox
                label="Strefa aktywna"
                name="isActive"
                checked={formData.isActive}
                onChange={handleChange}
              />
            )}
          </div>
        </div>

        <div className="relative z-0 order-1 lg:order-2 h-[40dvh] shrink-0 lg:h-auto lg:flex-1">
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
      </form>
    </Modal>
  );
};

export const GeozoneModal: React.FC<GeozoneModalProps> = (props) => {
  if (!props.isOpen) return null;

  return (
    <GeozoneModalContent
      key={props.initialData?.zoneId ?? 'new'}
      {...props}
    />
  );
};


