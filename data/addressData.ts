import { Address } from "@/types/address";

export const addresses: Address[] = [
  {
    id: "1",
    type: "Home",

    fullName: "Kartikeya Mishra",
    phone: "+91 98765 43210",

    addressLine1: "221B Baker Street",
    addressLine2: "Civil Lines",

    landmark: "Near Main Market",

    city: "Kanpur",
    state: "Uttar Pradesh",
    pincode: "208001",

    isDefault: true,
  },

  {
    id: "2",
    type: "Office",

    fullName: "Kartikeya Mishra",
    phone: "+91 98765 43210",

    addressLine1: "2nd Floor, Skytex Cowork",
    addressLine2: "Sector 63",

    city: "Noida",
    state: "Uttar Pradesh",
    pincode: "201309",

    isDefault: false,
  },

  {
    id: "3",
    type: "Other",

    fullName: "Kartikeya Mishra",
    phone: "+91 98765 43210",

    addressLine1: "Flat No. 12",
    addressLine2: "Green Park",

    city: "Kanpur",
    state: "Uttar Pradesh",
    pincode: "208002",

    isDefault: false,
  },
];