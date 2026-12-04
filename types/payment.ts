export type PaymentCategory =
  | "recommended"
  | "cards"
  | "wallets"
  | "bank"
  | "cod";

export interface PaymentMethod {
  id: string;
  name: string;
  logo: string;
  category: PaymentCategory;
}