import {
  Address,
  AddAddressFormValues,
} from "@/types/address";

/**
 * Convert AddAddressForm data
 * into our main Address model.
 */
export function formValuesToAddress(
  data: AddAddressFormValues,
  id: string
): Address {
  return {
    id,

    fullName: data.fullName,
    phone: data.phone,

    addressLine1: data.house,
    addressLine2: data.street,

    landmark: data.landmark,

    city: data.city,
    state: data.state,
    pincode: data.pincode,

    type: data.type,

    isDefault: data.isDefault,
  };
}

/**
 * Convert Address data
 * back into AddAddressForm values.
 *
 * Used when editing an existing address.
 */
export function addressToFormValues(
  address: Address
): AddAddressFormValues {
  return {
    fullName: address.fullName,
    phone: address.phone,

    house: address.addressLine1,
    street: address.addressLine2 ?? "",

    landmark: address.landmark ?? "",

    pincode: address.pincode,
    city: address.city,
    state: address.state,

    type: address.type,

    isDefault: address.isDefault,
  };
}