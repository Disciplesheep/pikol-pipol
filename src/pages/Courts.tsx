import { useState } from 'react';
import { MapContainer, TileLayer, Marker, Popup } from 'react-leaflet';
import { Icon } from 'leaflet';
import { Star, Lightbulb, MapPin, CheckCircle } from 'lucide-react';
import { Card, Badge } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { useToast } from '@/store/uiStore';
import { useHaptics } from '@/hooks/useHaptics';
import { analytics } from '@/services/analytics';
import { MOCK_COURTS } from '@/data/mockCourts';
import type { Court } from '@/types';

const paddleIcon = new Icon({
  iconUrl: 'https://raw.githubusercontent.com/pointhi/leaflet-color-markers/master/img/marker-icon-2x-green.png',
  shadowUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/0.7.7/images/marker-shadow.png',
  iconSize: [25, 41], iconAnchor: [12, 41], popupAnchor: [1, -34], shadowSize: [41, 41],
});

function CourtCard({
  court, selected, checkedIn, onClick, onCheckIn,
}: {
  court: Court;
  selected: boolean;
  checkedIn: boolean;
  onClick: () => void;
  onCheckIn: () => void;
}) {
  return (
    <Card
      onClick={onClick}
      className={`cursor-pointer transition-all hover:border-navy-muted ${selected ? 'ring-2 ring-violet-muted border-navy-muted' : ''}`}
    >
      <div className="flex items-start justify-between gap-2">
        <div className="flex-1 min-w-0">
          <p className="font-body font-semibold text-sm text-navy-dark truncate">{court.name}</p>
          <p className="text-xs text-gray-500 mt-0.5 truncate">{court.address}</p>

          <div className="flex flex-wrap gap-1.5 mt-2">
            <Badge label={court.type} variant={court.type === 'Indoor' ? 'blue' : 'green'}/>
            <Badge label={court.surface} variant="gray"/>
            <Badge label={court.fee} variant={court.fee === 'Free' ? 'green' : 'amber'}/>
            {court.openPlay && <Badge label="Open Play" variant="green" dot/>}
            {checkedIn && <Badge label="Checked in ✓" variant="green" dot/>}
          </div>
        </div>

        <div className="flex-shrink-0 text-right">
          <div className="flex items-center gap-0.5 text-blush-dark">
            <Star size={12} fill="currentColor"/>
            <span className="text-xs font-medium">{court.rating}</span>
          </div>
          <p className="text-xs text-gray-400 mt-1">{court.courts} courts</p>
          {court.lights && <Lightbulb size={12} className="text-lime ml-auto mt-1"/>}
        </div>
      </div>

      {/* Check-in button — only visible when card is selected */}
      {selected && (
        <div
          className="mt-3 pt-3 border-t border-gray-100"
          onClick={e => e.stopPropagation()}
        >
          <Button
            size="sm"
            variant={checkedIn ? 'secondary' : 'primary'}
            onClick={onCheckIn}
            fullWidth
          >
            {checkedIn
              ? <><CheckCircle size={14}/> Checked in</>
              : <><MapPin size={14}/> Check in here</>
            }
          </Button>
          {checkedIn && (
            <p className="text-xs text-center text-gray-400 mt-1.5">
              Your check-in was posted to the community feed
            </p>
          )}
        </div>
      )}
    </Card>
  );
}

export default function Courts() {
  const toast   = useToast();
  const { impact, notification } = useHaptics();

  const [selected,   setSelected]   = useState<Court | null>(null);
  const [checkedIn,  setCheckedIn]  = useState<Set<string>>(new Set());
  const [filter,     setFilter]     = useState<'all'|'indoor'|'outdoor'|'free'>('all');

  const filtered = MOCK_COURTS.filter(c =>
    filter === 'indoor'  ? c.type === 'Indoor'  :
    filter === 'outdoor' ? c.type === 'Outdoor' :
    filter === 'free'    ? c.fee === 'Free'     : true,
  );

  const center: [number, number] = [14.5799, 121.0497];

  async function handleCheckIn(court: Court) {
    if (checkedIn.has(court.id)) return;

    await impact('medium');
    await notification('success');

    setCheckedIn(prev => new Set([...prev, court.id]));
    analytics.courtViewed(court.id);

    toast.success(
      `Checked in at ${court.name}!`,
      'Your check-in was posted to the community feed',
    );

    // TODO: write to Firestore feed collection
    // await addDoc(collection(db, 'feed'), {
    //   type: 'court_checkin',
    //   authorId: auth.currentUser!.uid,
    //   content: `Just checked in at ${court.name} 🏓`,
    //   meta: { courtId: court.id },
    //   createdAt: serverTimestamp(),
    // });
  }

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h1 className="font-display text-3xl text-navy-dark">Find Courts</h1>
        <div className="flex items-center gap-1 text-xs text-gray-500">
          <MapPin size={13}/>{MOCK_COURTS.length} venues
        </div>
      </div>

      {/* Filter pills */}
      <div className="flex gap-2 overflow-x-auto pb-1">
        {(['all', 'indoor', 'outdoor', 'free'] as const).map(f => (
          <button
            key={f}
            onClick={() => setFilter(f)}
            className={`flex-shrink-0 px-3 py-1.5 rounded-full text-xs font-medium capitalize transition-all ${
              filter === f
                ? 'bg-navy-dark text-white'
                : 'bg-white border border-gray-200 text-gray-600 hover:border-navy-muted'
            }`}
          >
            {f}
          </button>
        ))}
      </div>

      {/* Map */}
      <Card padded={false} className="overflow-hidden h-72">
        <MapContainer center={center} zoom={12} style={{ height: '100%', width: '100%' }} className="z-0">
          <TileLayer
            attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
            url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
          />
          {filtered.map(court => (
            <Marker
              key={court.id}
              position={[court.lat, court.lng]}
              icon={paddleIcon}
              eventHandlers={{ click: () => setSelected(court) }}
            >
              <Popup>
                <div>
                  <p className="font-semibold text-sm">{court.name}</p>
                  <p className="text-xs text-gray-500">{court.address}</p>
                  <p className="text-xs mt-1">{court.courts} courts · {court.type} · {court.fee}</p>
                </div>
              </Popup>
            </Marker>
          ))}
        </MapContainer>
      </Card>

      {/* Court list */}
      <div className="space-y-3">
        {filtered.map(court => (
          <CourtCard
            key={court.id}
            court={court}
            selected={selected?.id === court.id}
            checkedIn={checkedIn.has(court.id)}
            onClick={() => setSelected(court === selected ? null : court)}
            onCheckIn={() => handleCheckIn(court)}
          />
        ))}
      </div>
    </div>
  );
}
