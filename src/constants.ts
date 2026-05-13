import { InventoryItem } from './types';

export const INITIAL_INVENTORY: InventoryItem[] = [
  { id: '1', name: 'Microscope Binocular', sku: 'MC-001', brand: 'Olympus', stock: 12, type: 'Equipment', location: 'Rack A-1', condition: 'Good', image: 'https://images.unsplash.com/photo-1518152006812-edab29b069ac?auto=format&fit=crop&q=80&w=600' },
  { id: '2', name: 'Distilled Water (5L)', sku: 'CH-005', brand: 'LabSafe', stock: 5, type: 'Chemical', location: 'Cabinet B', condition: 'Good', image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTgeCGZTg8cw646oHsAdnj2ainNR6SOpeMDGA&s' },
  { id: '3', name: 'Centrifuge High Speed', sku: 'EQ-042', brand: 'ThermoScientific', stock: 4, type: 'Equipment', location: 'Rack B-1', condition: 'Good', image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTEGep95idX5b08CmqCB7_PNMI7doCkcJRgVQ&s' },
  { id: '4', name: 'Erlenmeyer Flask 250ml', sku: 'GL-102', brand: 'Pyrex', stock: 50, type: 'Glassware', location: 'Rack C-5', condition: 'Good', image: 'https://encrypted-tbn3.gstatic.com/shopping?q=tbn:ANd9GcRnBtulrTDGqu2IoOm4ALJgs0JwAzIh-ZZEecHqeLZ76PHI18DMVJE-dkvPjpXy-zGFabOSCtT2VmfM1OTnxc-ITnxicit5NFkd2MOJ4inoXTyMT00STKSUnNQRieaWgPZKQodCQtyl4w&usqp=CAc' },
  { id: '5', name: 'Analytical Balance', sku: 'EQ-015', brand: 'Mettler Toledo', stock: 8, type: 'Equipment', location: 'Bench 2', condition: 'Good', image: 'https://encrypted-tbn2.gstatic.com/shopping?q=tbn:ANd9GcTWtUTODNz5DWgEmdGT4XI0hPqT6GoJYh_aPwcIOgAtauv97BQiMhsui2DTjc2pLK5tVfzmsPOGYXR6-81p8CIiEN80lC7551ncZHAOc_gYHm7SSpYLZaleBWMksgTOtY_B6zrQDx03Xok&usqp=CAc' },
  { id: '6', name: 'Ethanol 96% (1L)', sku: 'CH-012', brand: 'Merck', stock: 2, type: 'Chemical', location: 'Cabinet B', condition: 'Good', image: 'https://siplah.blibli.com/data/images/SPKD-0001-00651/c6debc0d-32e5-43f0-9e03-6f0297da41cc.jpg' },
];
