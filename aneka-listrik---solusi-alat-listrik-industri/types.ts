
export interface Product {
  id: string | number;
  name: string;
  category: string;
  description: string;
  price: string; // Menambahkan kolom harga
  image: string;
  tokopediaUrl: string;
  shopeeUrl: string;
  whatsappUrl: string;
}

export interface NavItem {
  label: string;
  href: string;
}
