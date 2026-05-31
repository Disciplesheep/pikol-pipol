import type { Tournament } from '../types';
import { MOCK_PLAYERS } from './mockPlayers';
const [maya,james,sara,ben,kira,marco,lena,diego] = MOCK_PLAYERS;
export const MOCK_TOURNAMENTS: Tournament[] = [
  {
    id:'t1', name:'Metro Manila Open', format:'single_elimination', matchFormat:'doubles',
    status:'active', startDate:'2026-05-25', endDate:'2026-05-26',
    location:'BGC Pickleball Hub, Taguig', entryFee:500, prizePool:15000, maxEntries:8,
    entries:[
      {id:'e1',players:[sara,diego],seed:1},{id:'e2',players:[kira,lena],seed:2},
      {id:'e3',players:[maya,james],seed:3},{id:'e4',players:[marco,ben],seed:4},
    ],
    bracket:[
      {id:'b1',round:1,position:1,entry1:{id:'e1',players:[sara,diego],seed:1},entry2:{id:'e4',players:[marco,ben],seed:4},score1:11,score2:5,winnerId:'e1',status:'completed'},
      {id:'b2',round:1,position:2,entry1:{id:'e2',players:[kira,lena],seed:2},entry2:{id:'e3',players:[maya,james],seed:3},score1:9,score2:11,winnerId:'e3',status:'completed'},
      {id:'b3',round:2,position:1,entry1:{id:'e1',players:[sara,diego],seed:1},entry2:{id:'e3',players:[maya,james],seed:3},status:'scheduled'},
    ],
  },
  {
    id:'t2', name:'QC Club Championship', format:'round_robin', matchFormat:'singles',
    status:'upcoming', startDate:'2026-06-07', endDate:'2026-06-08',
    location:'UP Diliman Courts, QC', entryFee:300, prizePool:8000, maxEntries:8,
    entries:[{id:'e5',players:[maya],seed:1},{id:'e6',players:[diego],seed:2},{id:'e7',players:[sara],seed:3},{id:'e8',players:[kira],seed:4}],
    bracket:[],
  },
  {
    id:'t3', name:'Makati Paddle Classic', format:'double_elimination', matchFormat:'doubles',
    status:'completed', startDate:'2026-04-19', endDate:'2026-04-20',
    location:'Makati Paddle Club', entryFee:600, prizePool:20000, maxEntries:8,
    entries:[{id:'e9',players:[sara,diego],seed:1},{id:'e10',players:[maya,james],seed:2},{id:'e11',players:[kira,lena],seed:3},{id:'e12',players:[marco,ben],seed:4}],
    bracket:[],
  },
];
