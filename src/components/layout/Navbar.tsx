import { NavLink } from 'react-router-dom';
import {
  Home, Trophy, MapPin, Calendar, Users, BarChart2, Target,
  UserSearch, PlayCircle, Settings, Search, Radio, Bell,
} from 'lucide-react';
import { clsx } from 'clsx';
import { useUnreadCount } from '@/hooks/useUnreadCount';

const PRIMARY_NAV = [
  { to: '/',             label: 'Home',        icon: Home        },
  { to: '/scoreboard',   label: 'Score',       icon: Target      },
  { to: '/schedule',     label: 'Schedule',    icon: Calendar    },
  { to: '/tournaments',  label: 'Tourneys',    icon: Trophy      },
  { to: '/courts',       label: 'Courts',      icon: MapPin      },
  { to: '/feed',         label: 'Feed',        icon: Users       },
  { to: '/profile',      label: 'Stats',       icon: BarChart2   },
];

const SECONDARY_NAV = [
  { to: '/live',          label: 'Live',        icon: Radio       },
  { to: '/matchmaking',   label: 'Matchmaking', icon: UserSearch  },
  { to: '/open-play',     label: 'Open Play',   icon: PlayCircle  },
  { to: '/search',        label: 'Search',      icon: Search      },
  { to: '/notifications', label: 'Alerts',      icon: Bell        },
  { to: '/settings',      label: 'Settings',    icon: Settings    },
];

const MOBILE_NAV = [
  { to: '/',              label: 'Home',        icon: Home        },
  { to: '/scoreboard',    label: 'Score',       icon: Target      },
  { to: '/schedule',      label: 'Schedule',    icon: Calendar    },
  { to: '/feed',          label: 'Feed',        icon: Users       },
  { to: '/notifications', label: 'Alerts',      icon: Bell        },
];

function NavItem({ to, label, icon: Icon, badge }: {
  to: string; label: string; icon: typeof Home; badge?: number;
}) {
  return (
    <NavLink
      to={to}
      end={to === '/'}
      className={({ isActive }) => clsx(
        'flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-all relative',
        isActive
          ? 'bg-lime text-navy-dark font-semibold'
          : 'text-navy-muted hover:bg-navy-light/60 hover:text-white',
      )}
    >
      <Icon size={18}/>
      {label}
      {!!badge && (
        <span className="absolute right-2 top-1.5 min-w-[18px] h-[18px] bg-fire text-white text-[10px] font-bold rounded-full flex items-center justify-center px-1">
          {badge > 9 ? '9+' : badge}
        </span>
      )}
    </NavLink>
  );
}

function MobileNavItem({ to, label, icon: Icon, badge }: {
  to: string; label: string; icon: typeof Home; badge?: number;
}) {
  return (
    <NavLink
      to={to}
      end={to === '/'}
      className={({ isActive }) => clsx(
        'flex-1 flex flex-col items-center gap-0.5 py-2 text-xs transition-all relative',
        isActive ? 'text-lime' : 'text-navy-muted',
      )}
    >
      <div className="relative">
        <Icon size={20}/>
        {!!badge && (
          <span className="absolute -top-1 -right-1 min-w-[14px] h-[14px] bg-fire text-white text-[9px] font-bold rounded-full flex items-center justify-center px-0.5">
            {badge > 9 ? '9+' : badge}
          </span>
        )}
      </div>
      <span className="text-[10px]">{label}</span>
    </NavLink>
  );
}

export function Navbar() {
  const unread = useUnreadCount();

  return (
    <>
      {/* Desktop sidebar — navy dark base */}
      <aside className="hidden md:flex flex-col fixed left-0 top-0 h-screen w-56 bg-navy-dark z-40">
        {/* Logo — violet pill accent + lime dot */}
        <div className="px-5 py-6 border-b border-navy">
          <div className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-lime animate-pulse"/>
            <span className="font-display text-2xl text-white">Pikol</span>
            <span className="font-display text-2xl text-lime ml-0.5">Pipol</span>
          </div>
        </div>

        <nav className="flex-1 px-3 py-4 space-y-1 overflow-y-auto">
          {PRIMARY_NAV.map(({ to, label, icon }) => (
            <NavItem key={to} to={to} label={label} icon={icon}/>
          ))}

          <div className="border-t border-navy my-2 pt-2">
            <p className="text-[10px] text-navy-muted uppercase tracking-widest px-3 mb-1">More</p>
            {SECONDARY_NAV.map(({ to, label, icon }) => (
              <NavItem
                key={to}
                to={to}
                label={label}
                icon={icon}
                badge={to === '/notifications' ? unread : undefined}
              />
            ))}
          </div>
        </nav>

        <div className="px-5 py-4 border-t border-navy">
          {/* Violet accent pill at bottom */}
          <div className="flex items-center gap-2">
            <span className="w-1.5 h-1.5 rounded-full bg-violet"/>
            <p className="text-xs text-navy-muted">v0.1.0 · mock data</p>
          </div>
        </div>
      </aside>

      {/* Mobile bottom bar */}
      <nav className="md:hidden fixed bottom-0 left-0 right-0 bg-navy-dark border-t border-navy z-40 flex">
        {MOBILE_NAV.map(({ to, label, icon }) => (
          <MobileNavItem
            key={to}
            to={to}
            label={label}
            icon={icon}
            badge={to === '/notifications' ? unread : undefined}
          />
        ))}
      </nav>
    </>
  );
}
