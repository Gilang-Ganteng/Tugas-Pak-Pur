export interface InventoryItem {
  id: string;
  name: string;
  sku: string;
  brand: string;
  stock: number;
  type: 'Equipment' | 'Chemical' | 'Glassware';
  location: string;
  condition: 'Good' | 'Fair' | 'Maintenance Required';
  image?: string;
}

export interface CartItem extends InventoryItem {
  requestedQty: number;
  durationDays: number;
}

export interface LoanRequest {
  id: string;
  requesterName: string;
  studentId: string;
  purpose: string;
  items: CartItem[];
  status: 'Pending' | 'Active' | 'Returned';
  createdAt: string;
}
