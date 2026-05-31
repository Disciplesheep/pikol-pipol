import type { Court } from '../types';
export const MOCK_COURTS: Court[] = [
  { id:'c1', name:'Acacia Pickleball Complex',  address:'Acacia Estates, Taguig',           city:'Taguig',      lat:14.5126, lng:121.0504, courts:6, surface:'Sport Court', type:'Outdoor', lights:true,  fee:'Paid', rating:4.8, openPlay:true  },
  { id:'c2', name:'BGC Pickleball Hub',         address:'5th Ave, Bonifacio Global City',   city:'Taguig',      lat:14.5499, lng:121.0511, courts:4, surface:'Sport Court', type:'Indoor',  lights:true,  fee:'Paid', rating:4.9, openPlay:true  },
  { id:'c3', name:'UP Diliman Courts',          address:'University of the Philippines',    city:'Quezon City', lat:14.6546, lng:121.0677, courts:3, surface:'Concrete',    type:'Outdoor', lights:false, fee:'Free', rating:3.9, openPlay:true  },
  { id:'c4', name:'Ortigas Pickleball Center',  address:'San Miguel Ave, Ortigas Center',   city:'Pasig',       lat:14.5867, lng:121.0614, courts:8, surface:'Sport Court', type:'Indoor',  lights:true,  fee:'Paid', rating:4.7, openPlay:false },
  { id:'c5', name:'Marikina Sports Complex',    address:'Marikina Sports Center',           city:'Marikina',    lat:14.6410, lng:121.1076, courts:5, surface:'Asphalt',     type:'Outdoor', lights:true,  fee:'Free', rating:4.1, openPlay:true  },
  { id:'c6', name:'Makati Paddle Club',         address:'Dela Rosa St, Legazpi Village',    city:'Makati',      lat:14.5547, lng:121.0244, courts:4, surface:'Wood',        type:'Indoor',  lights:true,  fee:'Paid', rating:4.6, openPlay:true  },
];
