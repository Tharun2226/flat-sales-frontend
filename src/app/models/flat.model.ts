export interface Flat {
  flatId: number;
  flatNumber: string;
  floor: number;
  numberOfRooms: number;
  numberOfBathrooms: number;
  isAvailable: boolean;
  price: number;
  areaSqFt: number;
  furnishingType: string;
  description: string;
  flatAmenities?: FlatAmenity[];
}

export interface Amenity {
  amenityId: number;
  amenityName: string;
  description: string;
}

export interface FlatAmenity {
  flatId: number;
  amenityId: number;
  amenity: Amenity;
}
