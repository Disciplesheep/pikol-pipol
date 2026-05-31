import { useState } from 'react';
import { Bell, BellOff, CheckCheck, Trophy, Calendar, Target, TrendingUp, Flag, Users } from 'lucide-react';
import { Card } from '@/components/ui/Card';
import { MOCK_NOTIFICATIONS } from '@/data/mockNotifications';
import type { AppNotification, NotificationType } from '@/types/notifications';
import { format } from '@/utils/date';

const TYPE_ICON: Record<NotificationType, typeof Bell> = {
  match_challenge:   Target,
  match_reminder:    Calendar,
  match_result:      Trophy,
  tournament_update: Trophy,
  rating_change:     TrendingUp,
  dispute_resolved:  Flag,
  open_play_invite:  Users,
};

const TYPE_COLOR: Record<NotificationType, string> = {
  match_challenge:   'bg-blush-muted text-blush-dark',
  match_reminder:    'bg-blue-100 text-blue-600',
  match_result:      'bg-violet-muted/20 text-navy-dark',
  tournament_update: 'bg-blush-muted text-blush-dark',
  rating_change:     'bg-green-100 text-green-600',
  dispute_resolved:  'bg-red-100 text-red-500',
  open_play_invite:  'bg-purple-100 text-purple-600',
};

function NotifCard({ notif, onRead }: { notif: AppNotification; onRead: (id: string) => void }) {
  const Icon  = TYPE_ICON[notif.type];
  const color = TYPE_COLOR[notif.type];

  return (
    <button
      onClick={() => onRead(notif.id)}
      className={`w-full text-left transition-all ${notif.read ? 'opacity-70' : ''}`}
    >
      <Card className={`flex items-start gap-3 hover:border-navy-muted transition-all ${!notif.read ? 'border-violet-muted/20 bg-violet-muted/10/30' : ''}`}>
        <div className={`w-9 h-9 rounded-xl flex items-center justify-center flex-shrink-0 ${color}`}>
          <Icon size={16}/>
        </div>
        <div className="flex-1 min-w-0">
          <div className="flex items-start justify-between gap-2">
            <p className={`text-sm font-medium text-navy-dark ${!notif.read ? 'font-semibold' : ''}`}>
              {notif.title}
            </p>
            {!notif.read && (
              <span className="w-2 h-2 rounded-full bg-lime flex-shrink-0 mt-1.5"/>
            )}
          </div>
          <p className="text-xs text-gray-600 mt-0.5 leading-relaxed">{notif.body}</p>
          <p className="text-xs text-gray-400 mt-1">{format(notif.createdAt, true)}</p>
        </div>
      </Card>
    </button>
  );
}

export default function Notifications() {
  const [items, setItems] = useState(MOCK_NOTIFICATIONS);
  const unread = items.filter(n => !n.read).length;

  function markRead(id: string) {
    setItems(prev => prev.map(n => n.id === id ? { ...n, read: true } : n));
    // TODO: update Firestore notifications/{uid}/items/{id}
  }

  function markAllRead() {
    setItems(prev => prev.map(n => ({ ...n, read: true })));
    // TODO: batch update Firestore
  }

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <h1 className="font-display text-3xl text-navy-dark">Notifications</h1>
          {unread > 0 && (
            <span className="bg-lime text-white text-xs font-bold px-2 py-0.5 rounded-full">
              {unread}
            </span>
          )}
        </div>
        {unread > 0 && (
          <button
            onClick={markAllRead}
            className="flex items-center gap-1.5 text-xs text-violet hover:underline"
          >
            <CheckCheck size={13}/> Mark all read
          </button>
        )}
      </div>

      {items.length === 0 ? (
        <Card>
          <div className="text-center py-12">
            <BellOff size={32} className="text-gray-300 mx-auto mb-3"/>
            <p className="font-display text-lg text-navy-dark">All caught up</p>
            <p className="text-sm text-gray-500 mt-1">No notifications yet</p>
          </div>
        </Card>
      ) : (
        <div className="space-y-2">
          {items.map(n => <NotifCard key={n.id} notif={n} onRead={markRead}/>)}
        </div>
      )}
    </div>
  );
}

