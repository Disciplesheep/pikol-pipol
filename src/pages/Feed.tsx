import { useState, memo, useCallback } from 'react';
import { Heart, MessageCircle, Trophy, MapPin, Award, FileText } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { Card, Avatar, Badge } from '@/components/ui/Card';
import { VirtualList } from '@/components/ui/VirtualList';
import { MOCK_FEED } from '@/data/mockFeed';
import { format } from '@/utils/date';
import { analytics } from '@/services/analytics';
import type { FeedItem, FeedItemType } from '@/types';

const TYPE_ICON: Record<FeedItemType, typeof Trophy> = {
  match_result: Trophy, achievement: Award,
  tournament_result: Trophy, post: FileText, court_checkin: MapPin,
};
const TYPE_BADGE: Record<FeedItemType, { label: string; variant: 'green'|'amber'|'blue'|'gray' }> = {
  match_result:      { label: 'Match',       variant: 'green' },
  achievement:       { label: 'Achievement', variant: 'amber' },
  tournament_result: { label: 'Tournament',  variant: 'amber' },
  post:              { label: 'Post',        variant: 'gray'  },
  court_checkin:     { label: 'Check-in',    variant: 'blue'  },
};

// FeedCard — memoised to prevent re-renders when parent state changes
const FeedCard = memo(function FeedCard({ item: init }: { item: FeedItem }) {
  const [item, setItem] = useState(init);
  const navigate = useNavigate();
  const Icon  = TYPE_ICON[item.type];
  const badge = TYPE_BADGE[item.type];

  const toggleLike = useCallback(() => {
    setItem(p => ({ ...p, liked: !p.liked, likes: p.liked ? p.likes - 1 : p.likes + 1 }));
  }, []);

  return (
    <Card className="space-y-3 mb-3">
      <div className="flex items-start gap-3">
        <button
          onClick={() => navigate(`/players/${item.author.id}`)}
          className="flex-shrink-0"
          aria-label={`View ${item.author.name}'s profile`}
        >
          <Avatar initials={item.author.avatar} size="md"/>
        </button>
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2 flex-wrap">
            <span className="font-semibold text-sm text-navy-dark dark:text-white">{item.author.name}</span>
            <Badge label={badge.label} variant={badge.variant}/>
            <span className="text-xs text-gray-400 ml-auto">{format(item.createdAt, true)}</span>
          </div>
          <p className="text-xs text-gray-400 dark:text-gray-500">
            {item.author.skillLevel} · {item.author.rating.toFixed(1)}
          </p>
        </div>
      </div>

      <p className="text-sm text-gray-800 dark:text-gray-200 leading-relaxed">{item.content}</p>

      <div className="flex items-center gap-4 border-t border-gray-100 dark:border-gray-800 pt-3">
        <button
          onClick={toggleLike}
          aria-label={item.liked ? 'Unlike' : 'Like'}
          aria-pressed={item.liked}
          className={`flex items-center gap-1.5 text-xs transition-colors ${
            item.liked ? 'text-red-500' : 'text-gray-400 hover:text-red-400'
          }`}
        >
          <Heart size={15} fill={item.liked ? 'currentColor' : 'none'}/>{item.likes}
        </button>
        <button
          className="flex items-center gap-1.5 text-xs text-gray-400 hover:text-violet transition-colors"
          aria-label="View comments"
        >
          <MessageCircle size={15}/>{item.comments}
        </button>
        <div className="ml-auto flex items-center gap-1 text-xs text-gray-400">
          <Icon size={13}/><span>{badge.label}</span>
        </div>
      </div>
    </Card>
  );
});

export default function Feed() {
  const [showCompose, setCompose] = useState(false);
  const [postText,   setPostText] = useState('');

  const renderItem = useCallback(
    (item: FeedItem) => <FeedCard item={item}/>,
    [],
  );

  function handlePost() {
    analytics.feedPostCreated();
    alert('Posted: ' + postText);
    setCompose(false);
    setPostText('');
  }

  return (
    <div className="space-y-4">
      <h1 className="font-display text-3xl text-navy-dark dark:text-white">Community</h1>

      {!showCompose ? (
        <button
          onClick={() => setCompose(true)}
          className="w-full text-left border border-dashed border-navy-muted rounded-2xl px-4 py-3 text-sm text-gray-400 hover:border-violet-light hover:text-gray-600 transition-all"
        >
          Share something with the community…
        </button>
      ) : (
        <Card>
          <textarea
            autoFocus
            value={postText}
            onChange={e => setPostText(e.target.value)}
            placeholder="What's happening on the court?"
            rows={3}
            maxLength={500}
            className="w-full resize-none border-none outline-none text-sm text-gray-800 dark:text-gray-200 dark:bg-transparent placeholder-gray-400"
          />
          <div className="flex justify-between items-center mt-2 border-t border-gray-100 dark:border-gray-800 pt-3">
            <span className="text-xs text-gray-400">{postText.length}/500</span>
            <div className="flex gap-2">
              <button
                onClick={() => { setCompose(false); setPostText(''); }}
                className="text-sm text-gray-400 hover:text-gray-600"
              >
                Cancel
              </button>
              <button
                onClick={handlePost}
                disabled={!postText.trim()}
                className="px-4 py-1.5 bg-navy-dark text-white text-sm rounded-xl disabled:opacity-40 hover:bg-violet transition-all"
              >
                Post
              </button>
            </div>
          </div>
        </Card>
      )}

      <VirtualList
        items={MOCK_FEED}
        renderItem={renderItem}
        keyExtractor={item => item.id}
        estimatedHeight={180}
        overscan={3}
      />
    </div>
  );
}
