export type AddressType = "Home" | "Office" | "Other";

export interface Address {
  id: string;

  fullName: string;
  phone: string;

  addressLine1: string;
  addressLine2?: string;

  landmark?: string;

  city: string;
  state: string;
  pincode: string;

  type: AddressType;

  isDefault: boolean;
}

export interface AddAddressFormValues {
  fullName: string;
  phone: string;

  house: string;
  street: string;
  landmark: string;

  pincode: string;
  city: string;
  state: string;

  type: AddressType;
  isDefault: boolean;
}