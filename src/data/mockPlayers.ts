import type { Player } from '../types';
export const MOCK_PLAYERS: Player[] = [
  { id:'p1', name:'Maya Reyes',  avatar:'MR', rating:5.2, skillLevel:'Advanced',     wins:34, losses:12, totalMatches:46, joinedAt:'2023-03-10', location:'Manila, PH' },
  { id:'p2', name:'James Tan',   avatar:'JT', rating:4.8, skillLevel:'Intermediate', wins:28, losses:20, totalMatches:48, joinedAt:'2023-05-22', location:'Quezon City, PH' },
  { id:'p3', name:'Sara Lopez',  avatar:'SL', rating:6.1, skillLevel:'Pro',          wins:55, losses:8,  totalMatches:63, joinedAt:'2022-11-01', location:'Makati, PH' },
  { id:'p4', name:'Ben Cruz',    avatar:'BC', rating:3.5, skillLevel:'Beginner',     wins:10, losses:18, totalMatches:28, joinedAt:'2024-01-15', location:'Pasig, PH' },
  { id:'p5', name:'Kira Santos', avatar:'KS', rating:5.7, skillLevel:'Advanced',     wins:41, losses:14, totalMatches:55, joinedAt:'2023-01-08', location:'Taguig, PH' },
  { id:'p6', name:'Marco Diaz',  avatar:'MD', rating:4.3, skillLevel:'Intermediate', wins:20, losses:22, totalMatches:42, joinedAt:'2023-07-30', location:'Mandaluyong, PH' },
  { id:'p7', name:'Lena Park',   avatar:'LP', rating:5.0, skillLevel:'Intermediate', wins:30, losses:18, totalMatches:48, joinedAt:'2023-04-12', location:'Quezon City, PH' },
  { id:'p8', name:'Diego Vera',  avatar:'DV', rating:6.5, skillLevel:'Pro',          wins:62, losses:9,  totalMatches:71, joinedAt:'2022-08-20', location:'Manila, PH' },
];
export const CURRENT_USER = MOCK_PLAYERS[0];
