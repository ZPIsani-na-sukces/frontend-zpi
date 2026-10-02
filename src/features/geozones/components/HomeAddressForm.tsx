import React, { useState, useEffect } from 'react';
import { Card, CardHeader, CardTitle, CardContent } from '../../../components/ui/Card';
import { Input } from '../../../components/ui/Input';
import { Button } from '../../../components/ui/Button';
import type { HomeAddressDto, SaveHomeAddressRequest } from '../../../types/geozones.types';
import { Home, MapPin, Loader2 } from 'lucide-react';
import { MapContainer, TileLayer, Marker, Popup, useMapEvents } from 'react-leaflet';
import L from 'leaflet';
import toast from 'react-hot-toast';

interface HomeAddressFormProps {
  initialData?: HomeAddressDto;
  onSave: (data: SaveHomeAddressRequest) => void;
  isLoading?: boolean;
}

const homeIcon = L.divIcon({
  html: `<div style="background-color: #2563eb; width: 24px; height: 24px; border-radius: 50%; border: 3px solid white; box-shadow: 0 2px 4px rgba(0,0,0,0.3);"></div>`,
  className: 'bg-transparent border-none',
  iconSize: [24, 24],
  iconAnchor: [12, 12],
});

const LocationPicker: React.FC<{ onChange: (lat: number, lng: number) => void }> = ({ onChange }) => {
  useMapEvents({
    click(e) {
      onChange(e.latlng.lat, e.latlng.lng);
    },
  });
  return null;
};

export const HomeAddressForm: React.FC<HomeAddressFormProps> = ({
  initialData,
  onSave,
  isLoading
}) => {
  const [formData, setFormData] = useState<SaveHomeAddressRequest>({
    countryCode: 'PL',
    postalCode: '',
    city: '',
    street: '',
    buildingNumber: '',
    apartmentNumber: '',
    coordinates: { latitude: 52.2297, longitude: 21.0122 }
  });

  const [isGeocoding, setIsGeocoding] = useState(false);
  const [showMap, setShowMap] = useState(false);

  useEffect(() => {
    if (initialData) {
      setFormData({
        countryCode: initialData.countryCode,
        postalCode: initialData.postalCode,
        city: initialData.city,
        street: initialData.street,
        buildingNumber: initialData.buildingNumber,
        apartmentNumber: initialData.apartmentNumber,
        coordinates: initialData.coordinates,
      });
      setShowMap(true);
    }
  }, [initialData]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleLocationChange = (lat: number, lng: number) => {
    setFormData(prev => ({ ...prev, coordinates: { latitude: lat, longitude: lng } }));
  };

  const handleGeocode = async () => {
    if (!formData.city || !formData.buildingNumber) {
      toast.error('Wypełnij przynajmniej miasto i numer budynku, aby wyszukać.');
      return;
    }
    
    setIsGeocoding(true);
    try {
      const queryParts = [];
      if (formData.street) queryParts.push(`${formData.street} ${formData.buildingNumber}`);
      queryParts.push(formData.city);
      queryParts.push(formData.countryCode);
      
      const q = encodeURIComponent(queryParts.join(', '));
      const res = await fetch(`https://nominatim.openstreetmap.org/search?format=json&q=${q}&limit=1`);
      const data = await res.json();
      
      if (data && data.length > 0) {
        const lat = parseFloat(data[0].lat);
        const lon = parseFloat(data[0].lon);
        setFormData(prev => ({ ...prev, coordinates: { latitude: lat, longitude: lon } }));
        setShowMap(true);
        toast.success('Znaleziono współrzędne dla tego adresu!');
      } else {
        toast.error('Nie udało się odnaleźć adresu na mapie. Wskaż dom ręcznie.');
        setShowMap(true);
      }
    } catch (e) {
      toast.error('Błąd połączenia z serwisem map.');
    } finally {
      setIsGeocoding(false);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSave(formData);
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Home className="w-5 h-5" />
          Adres domowy (Bezpieczny powrót)
        </CardTitle>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-4">
              <Input
                label="Ulica"
                name="street"
                value={formData.street || ''}
                onChange={handleChange}
                placeholder="np. Marszałkowska"
              />
              <div className="grid grid-cols-2 gap-4">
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
              <Button 
                type="button" 
                variant="secondary" 
                className="w-full flex items-center gap-2 justify-center"
                onClick={handleGeocode}
                disabled={isGeocoding}
              >
                {isGeocoding ? <Loader2 className="w-4 h-4 animate-spin" /> : <MapPin className="w-4 h-4" />}
                Pobierz współrzędne z adresu
              </Button>
            </div>
            
            <div className="h-full min-h-[250px] border border-black/10 rounded-lg overflow-hidden relative z-0 flex flex-col items-center justify-center bg-surface-variant/20">
              {!showMap ? (
                <div className="text-center p-4 text-on-surface-variant text-sm">
                  <MapPin className="w-8 h-8 mx-auto mb-2 opacity-50" />
                  Użyj przycisku obok, aby zlokalizować wpisany adres, lub ustaw współrzędne domyślne.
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
          </div>
          <div className="flex justify-end pt-2">
            <Button type="submit" disabled={isLoading}>
              Zapisz adres
            </Button>
          </div>
        </form>
      </CardContent>
    </Card>
  );
};
