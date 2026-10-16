import React, { useState } from 'react';
import { Card, CardHeader, CardTitle, CardContent } from '../../../components/ui/Card';
import { Input } from '../../../components/ui/Input';
import { Button } from '../../../components/ui/Button';
import type { HomeAddressDto, SaveHomeAddressRequest } from '../../../types/geozones.types';
import { useDetectAddress } from '../../../hooks/mutations/useGeozones';
import { useActiveSenior } from '../../../contexts/ActiveSeniorContext';
import { Home, MapPin, Loader2 } from 'lucide-react';
import { MapContainer, TileLayer, Marker, Popup } from 'react-leaflet';
import toast from 'react-hot-toast';
import { LocationPicker } from './LocationPicker';
import { homeIcon } from '../utils/mapIcons';
import { DEFAULT_MAP_CENTER } from '../constants';

interface HomeAddressFormProps {
  initialData?: HomeAddressDto;
  onSave: (data: SaveHomeAddressRequest) => void;
  isLoading?: boolean;
}

const HomeAddressFormContent: React.FC<HomeAddressFormProps> = ({
  initialData,
  onSave,
  isLoading
}) => {
  const [formData, setFormData] = useState<SaveHomeAddressRequest>(() => ({
    countryCode: initialData?.countryCode ?? 'PL',
    postalCode: initialData?.postalCode ?? '',
    city: initialData?.city ?? '',
    street: initialData?.street ?? '',
    buildingNumber: initialData?.buildingNumber ?? '',
    apartmentNumber: initialData?.apartmentNumber ?? '',
    coordinates: initialData?.coordinates ? { ...initialData.coordinates } : { ...DEFAULT_MAP_CENTER }
  }));

  const { activeSeniorId } = useActiveSenior();
  const { mutateAsync: detectAddress, isPending: isDetecting } = useDetectAddress();
  const [showMap, setShowMap] = useState(() => Boolean(initialData));

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleLocationChange = (lat: number, lng: number) => {
    setFormData(prev => ({ ...prev, coordinates: { latitude: lat, longitude: lng } }));
  };

  const handleDetectAddress = async () => {
    if (!activeSeniorId) return;
    try {
      const data = await detectAddress({
        seniorId: activeSeniorId,
        data: {
          latitude: formData.coordinates.latitude,
          longitude: formData.coordinates.longitude
        }
      });
      
      setFormData(prev => ({
        ...prev,
        countryCode: data.address.countryCode || prev.countryCode,
        postalCode: data.address.postcode || prev.postalCode,
        city: data.address.city || data.address.town || data.address.village || prev.city,
        street: data.address.road || prev.street,
        buildingNumber: data.address.houseNumber || prev.buildingNumber,
      }));
      toast.success('Pomyślnie pobrano adres na podstawie mapy!');
    } catch {
      toast.error('Nie udało się pobrać adresu z mapy.');
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSave(formData);
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-title-medium sm:text-title-large flex items-center gap-2">
          <Home className="w-5 h-5" />
          Adres domowy (Bezpieczny powrót)
        </CardTitle>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 sm:gap-6">
            <div className="space-y-4">
              <Input
                label="Ulica"
                name="street"
                value={formData.street || ''}
                onChange={handleChange}
                placeholder="np. Marszałkowska"
              />
              <div className="grid grid-cols-2 gap-3 sm:gap-4">
                <Input
                  label="Nr budynku *"
                  name="buildingNumber"
                  value={formData.buildingNumber}
                  onChange={handleChange}
                  required
                />
                <Input
                  label="Nr lokalu"
                  name="apartmentNumber"
                  value={formData.apartmentNumber || ''}
                  onChange={handleChange}
                />
              </div>
              <Input
                label="Kod pocztowy *"
                name="postalCode"
                value={formData.postalCode}
                onChange={handleChange}
                required
              />
              <Input
                label="Miasto *"
                name="city"
                value={formData.city}
                onChange={handleChange}
                required
              />
            </div>
            
            <div className="space-y-4 flex flex-col h-full">
              <div className="flex-1 min-h-[220px] sm:min-h-[280px] h-[220px] sm:h-auto border border-black/10 rounded-lg overflow-hidden relative z-0 flex flex-col items-center justify-center bg-surface-variant/20">
              {!showMap ? (
                <div
                  className="text-center p-4 text-on-surface-variant text-body-medium cursor-pointer"
                  onClick={() => setShowMap(true)}
                >
                  <MapPin className="w-8 h-8 mx-auto mb-2 opacity-50" />
                  Użyj przycisku obok, aby zlokalizować wpisany adres, lub kliknij tutaj, aby wybrać na mapie.
                </div>
              ) : (
                <MapContainer
                  center={[formData.coordinates.latitude, formData.coordinates.longitude]}
                  zoom={16}
                  style={{ height: '100%', width: '100%', zIndex: 0 }}
                  key={`${formData.coordinates.latitude}-${formData.coordinates.longitude}`}
                >
                  <TileLayer url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png" />
                  <LocationPicker onChange={handleLocationChange} />
                  <Marker position={[formData.coordinates.latitude, formData.coordinates.longitude]} icon={homeIcon}>
                    <Popup>
                      Możesz kliknąć w inne miejsce na mapie, <br/> aby precyzyjnie skorygować położenie domu.
                    </Popup>
                  </Marker>
                </MapContainer>
              )}
              </div>
               
              <Button
                type="button"
                variant="secondary"
                className="w-full flex items-center gap-2 justify-center max-sm:py-2.5 max-sm:text-xs max-sm:px-3 text-center"
                onClick={handleDetectAddress}
                disabled={isDetecting || !showMap}
              >
                {isDetecting ? <Loader2 className="w-4 h-4 animate-spin" /> :  "Pobierz dane adresu dla punktu na mapie"}
              </Button>
              
            </div>
          </div>
          <div className="flex justify-end pt-2">
            <Button type="submit" disabled={isLoading} className="w-full sm:w-auto">
              Zapisz adres
            </Button>
          </div>
        </form>
      </CardContent>
    </Card>
  );
};

export const HomeAddressForm: React.FC<HomeAddressFormProps> = ({
  initialData,
  onSave,
  isLoading,
}) => {
  return (
    <HomeAddressFormContent
      key={initialData ? `${initialData.seniorId}-${initialData.version}` : 'empty'}
      initialData={initialData}
      onSave={onSave}
      isLoading={isLoading}
    />
  );
};
