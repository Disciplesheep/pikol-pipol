import { Camera } from 'lucide-react';
import { useAvatarUpload } from '@/hooks/useAvatarUpload';
import { Avatar } from './Card';

interface Props { initials: string; photoURL?: string | null; size?: 'md'|'lg'; }

export function AvatarUpload({ initials, photoURL, size = 'lg' }: Props) {
  const { uploading, preview, progress, pickAndUpload } = useAvatarUpload();
  const src = preview ?? photoURL;
  const dim = size === 'lg' ? 'w-20 h-20' : 'w-14 h-14';

  return (
    <button
      onClick={pickAndUpload}
      disabled={uploading}
      className="relative group"
      aria-label="Change profile photo"
    >
      {src ? (
        <img src={src} alt="Avatar" className={`${dim} rounded-full object-cover border-2 border-violet-muted/20`}/>
      ) : (
        <Avatar initials={initials} size={size}/>
      )}

      {/* Overlay */}
      <div className={`absolute inset-0 rounded-full bg-black/40 flex items-center justify-center transition-opacity ${uploading ? 'opacity-100' : 'opacity-0 group-hover:opacity-100'}`}>
        {uploading
          ? <span className="text-xs text-white font-mono">{progress}%</span>
          : <Camera size={18} className="text-white"/>
        }
      </div>

      {/* Upload progress ring */}
      {uploading && (
        <svg className="absolute inset-0 w-full h-full -rotate-90">
          <circle cx="50%" cy="50%" r="48%" fill="none" stroke="#f4a261" strokeWidth="3"
            strokeDasharray={`${progress * 3.02} 302`}/>
        </svg>
      )}
    </button>
  );
}
