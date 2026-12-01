export interface NewShipment {
  id: string;
  orderId: string;
  batchId: string;
  material: string;
  category: string;
  quantityKg: number;
  pickupLocation: string;
  pickupContact: string;
  deliveryLocation: string;
  buyer: string;
  requiredDeliveryDate: string;
  priority: string;
  status: string;
}

export interface TransportVehicle {
  id: string;
  vehicleName: string;
  vehicleType: string;
  registrationNumber: string;
  capacityKg: number;
  status: string;
  driver: string;
  driverPhone: string;
}

export interface ShipmentAssignment {
  vehicleId: string;
  pickupDate: string;
  pickupSlot: string;
}

export interface AssignedShipment extends NewShipment {
  vehicleId: string;
  driver: string;
  pickupDate: string;
  pickupSlot: string;
  estimatedDelivery: string;
  pickupSequence: number;
  status: string;
}
