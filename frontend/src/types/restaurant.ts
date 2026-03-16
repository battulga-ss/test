export interface Address {
  building: string;
  street: string;
  zipcode: string;
}

export interface Restaurant {
  _id: string;
  name: string;
  cuisine: string;
  borough: string;
  address: Address;
}