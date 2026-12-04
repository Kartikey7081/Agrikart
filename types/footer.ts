export interface FooterLink {
  label: string;
  href: string;
}

export interface FooterSection {
  title: string;
  links: FooterLink[];
}

export interface FooterData {
  description: string;
  address: string;
  phone: string;
  email: string;
  sections: FooterSection[];
}