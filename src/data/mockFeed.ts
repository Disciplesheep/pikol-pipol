import type { FeedItem } from '../types';
import { MOCK_PLAYERS } from './mockPlayers';
const [maya,,sara,,kira,,,diego] = MOCK_PLAYERS;
export const MOCK_FEED: FeedItem[] = [
  { id:'f1', type:'match_result',      author:sara,  content:"Took down Maya 11-9 in a close one at BGC. She's been improving fast — watch out for her in the Metro Manila Open!",  likes:18, comments:4,  liked:false, createdAt:'2026-05-07T15:30:00' },
  { id:'f2', type:'achievement',       author:diego, content:"Just hit a 6.5 rating! Grinding every week at Acacia is paying off. Thanks to everyone who's been hitting with me.",    likes:31, comments:9,  liked:true,  createdAt:'2026-05-07T10:00:00' },
  { id:'f3', type:'tournament_result', author:maya,  content:"James and I are in the Metro Manila Open FINAL! We knocked out the #2 seeds Kira and Lena 11-9. See you in the final Sara and Diego!", likes:24, comments:11, liked:false, createdAt:'2026-05-25T12:00:00' },
  { id:'f4', type:'court_checkin',     author:kira,  content:"Morning session at Makati Paddle Club. Best indoor courts in the city — wood floor is elite. Open play at 7AM tomorrow!", likes:12, comments:3,  liked:false, createdAt:'2026-05-25T07:15:00' },
  { id:'f5', type:'post',              author:maya,  content:"Hot take: the kitchen is 80% of the game. Stop banging from the baseline and start working your dinks. Changed my game completely.", likes:44, comments:16, liked:true, createdAt:'2026-05-24T18:00:00' },
  { id:'f6', type:'post',              author:sara,  content:"QC Club Championship is coming June 7-8! Singles format, P300 entry, P8,000 prize pool. DM to register.", likes:27, comments:8, liked:false, createdAt:'2026-05-23T20:00:00' },
];
