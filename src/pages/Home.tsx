import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { Trophy, Calendar, MapPin, Users, ArrowRight, Activity, Radio } from 'lucide-react';
import { Card, StatCard, Badge, Avatar } from '@/components/ui/Card';
import { LiveMatchBanner } from '@/components/scorekeeping/LiveMatchBanner';
import { CURRENT_USER } from '@/data/mockPlayers';
import { getUpcomingMatches, MOCK_MATCHES } from '@/data/mockMatches';
import { MOCK_TOURNAMENTS } from '@/data/mockTournaments';
import { MOCK_FEED } from '@/data/mockFeed';
import { formatRating, ratingToSkillLevel } from '@/utils/rating';
import { format } from '@/utils/date';

export default function Home() {
  const { t } = useTranslation();

  const upcoming         = getUpcomingMatches().slice(0, 2);
  const activeTournament = MOCK_TOURNAMENTS.find(t => t.status === 'active');
  const liveMatches      = MOCK_MATCHES.filter(m => m.status === 'live');
  const latestPost       = MOCK_FEED[0];
  const winRate          = Math.round((CURRENT_USER.wins / (CURRENT_USER.totalMatches || 1)) * 100);

  return (
    <div className="space-y-6">

      {/* Greeting */}
      <div className="flex items-start justify-between">
        <div>
          <h1 className="font-display text-3xl text-navy-dark dark:text-white">
            {t('home.greeting', { name: CURRENT_USER.name.split(' ')[0] })}
          </h1>
          <p className="text-sm text-gray-500 dark:text-gray-400 mt-0.5">
            {ratingToSkillLevel(CURRENT_USER.rating)} · {formatRating(CURRENT_USER.rating)} rating
          </p>
        </div>
        <Avatar initials={CURRENT_USER.avatar} size="lg"/>
      </div>

      {/* Live banners */}
      {liveMatches.length > 0 && (
        <section>
          <div className="flex items-center justify-between mb-2">
            <div className="flex items-center gap-2">
              <Radio size={14} className="text-lime animate-pulse"/>
              <span className="text-sm font-medium text-navy-dark dark:text-white">
                {t('home.liveNow')}
              </span>
            </div>
            <Link to="/live" className="text-xs text-violet hover:underline">
              {t('home.seeAll')}
            </Link>
          </div>
          <div className="space-y-3">
            {liveMatches.slice(0, 2).map(m => (
              <LiveMatchBanner key={m.id} matchId={m.id}/>
            ))}
          </div>
        </section>
      )}

      {/* Stats */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        <StatCard label="Rating"   value={formatRating(CURRENT_USER.rating)} sub={ratingToSkillLevel(CURRENT_USER.rating)} icon={<Activity size={18}/>}/>
        <StatCard label="Win Rate" value={`${winRate}%`} sub={`${CURRENT_USER.wins}W · ${CURRENT_USER.losses}L`} icon={<Trophy size={18}/>}/>
        <StatCard label="Matches"  value={CURRENT_USER.totalMatches} sub="all time" icon={<Calendar size={18}/>}/>
        <StatCard label="Rank"     value="#3" sub="in your city" icon={<MapPin size={18}/>}/>
      </div>

      {/* Upcoming matches */}
      <section>
        <div className="flex items-center justify-between mb-3">
          <h2 className="font-display text-xl text-navy-dark dark:text-white">
            {t('home.upcomingMatches')}
          </h2>
          <Link to="/schedule" className="text-sm text-violet flex items-center gap-1 hover:underline">
            {t('home.viewAll')} <ArrowRight size={14}/>
          </Link>
        </div>
        <div className="space-y-3">
          {upcoming.length === 0 ? (
            <Card><p className="text-sm text-gray-500 text-center py-4">No upcoming matches.</p></Card>
          ) : (
            upcoming.map(match => (
              <Card key={match.id} className="flex items-center gap-4">
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 mb-1">
                    <Badge label={match.format} variant="green"/>
                    <Badge label={match.status} variant="amber" dot/>
                  </div>
                  <p className="font-medium text-navy-dark dark:text-white text-sm truncate">
                    {match.team1.players.map(p => p.name).join(' & ')} vs{' '}
                    {match.team2.players.map(p => p.name).join(' & ')}
                  </p>
                  <p className="text-xs text-gray-500 dark:text-gray-400 mt-0.5">
                    {match.courtName} · {format(match.scheduledAt)}
                  </p>
                </div>
                <ArrowRight size={16} className="text-gray-400 flex-shrink-0"/>
              </Card>
            ))
          )}
        </div>
      </section>

      {/* Active tournament */}
      {activeTournament && (
        <section>
          <h2 className="font-display text-xl text-navy-dark dark:text-white mb-3">
            {t('home.activeTournament')}
          </h2>
          <Card className="bg-gradient-to-br from-navy-dark to-navy-deeper border-violet">
            <div className="flex items-start justify-between">
              <div>
                <Badge label="LIVE" variant="amber" dot/>
                <h3 className="font-display text-xl text-white mt-2">{activeTournament.name}</h3>
                <p className="text-sm text-violet-muted/20 mt-1">{activeTournament.location}</p>
                <p className="text-xs text-navy-muted mt-1">
                  {activeTournament.entries.length}/{activeTournament.maxEntries} entries ·
                  ₱{activeTournament.prizePool.toLocaleString()} prize
                </p>
              </div>
              <Trophy size={36} className="text-lime opacity-80"/>
            </div>
            <Link to="/tournaments"
              className="inline-flex items-center gap-2 mt-4 px-4 py-2 bg-white/10 hover:bg-white/20 text-white text-sm rounded-xl transition-all">
              View bracket <ArrowRight size={14}/>
            </Link>
          </Card>
        </section>
      )}

      {/* Community snippet */}
      <section>
        <div className="flex items-center justify-between mb-3">
          <h2 className="font-display text-xl text-navy-dark dark:text-white">
            {t('home.community')}
          </h2>
          <Link to="/feed" className="text-sm text-violet flex items-center gap-1 hover:underline">
            {t('home.seeFeed')} <ArrowRight size={14}/>
          </Link>
        </div>
        <Card>
          <div className="flex items-start gap-3">
            <Avatar initials={latestPost.author.avatar} size="md"/>
            <div className="flex-1 min-w-0">
              <div className="flex items-center gap-2">
                <p className="font-semibold text-sm text-navy-dark dark:text-white">
                  {latestPost.author.name}
                </p>
                <p className="text-xs text-gray-400">{format(latestPost.createdAt, true)}</p>
              </div>
              <p className="text-sm text-gray-700 dark:text-gray-300 mt-1 line-clamp-2">
                {latestPost.content}
              </p>
            </div>
          </div>
        </Card>
      </section>

      {/* Quick actions */}
      <section>
        <h2 className="font-display text-xl text-navy-dark dark:text-white mb-3">
          {t('home.quickActions')}
        </h2>
        <div className="grid grid-cols-2 gap-3">
          {[
            { to:'/scoreboard', label:t('home.startMatch'), sub:t('home.liveScoring'),  color:'bg-navy-dark', icon:<Activity size={20} className="text-white"/> },
            { to:'/courts',     label:t('home.findCourts'), sub:t('home.nearbyVenues'), color:'bg-lime', icon:<MapPin size={20} className="text-white"/> },
            { to:'/schedule',   label:t('nav.schedule'),    sub:t('home.bookMatch'),     color:'bg-blue-600',  icon:<Calendar size={20} className="text-white"/> },
            { to:'/feed',       label:t('nav.feed'),        sub:t('home.socialFeed'),    color:'bg-purple-600',icon:<Users size={20} className="text-white"/> },
          ].map(({ to, label, sub, color, icon }) => (
            <Link key={to} to={to}>
              <Card className="flex items-center gap-3 hover:border-navy-muted dark:hover:border-violet transition-colors cursor-pointer">
                <div className={`w-10 h-10 rounded-xl flex items-center justify-center ${color}`}>
                  {icon}
                </div>
                <div>
                  <p className="font-semibold text-sm text-navy-dark dark:text-white">{label}</p>
                  <p className="text-xs text-gray-500 dark:text-gray-400">{sub}</p>
                </div>
              </Card>
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}
