export interface Parfume{
    id:number;
    name:string;
    price:number;
    brand:string;
    volume:number;
    genger: "male"|"female"|"unisex";
    category:string;
    stock:number;
    description:string;
    image_url:string;

}
export const parfumes: Parfume[] = [
  {
    id: 1,
    name: "Sauvage",
    price: 4250,
    brand: "Dior",
    volume: 100,
    genger: "male",
    category: "Fresh",
    stock: 12,
    description: "Свіжий чоловічий аромат із пряними нотами.",
    image_url: "/images/dior-sauvage.jpg",
  },
  {
    id: 2,
    name: "Libre",
    price: 3890,
    brand: "Yves Saint Laurent",
    volume: 90,
    genger: "female",
    category: "Sweet",
    stock: 8,
    description: "Квітковий аромат із теплим ванільним шлейфом.",
    image_url: "/images/ysl-libre.jpg",
  },
  {
    id: 3,
    name: "Baccarat Rouge 540",
    price: 9800,
    brand: "Maison Francis Kurkdjian",
    volume: 70,
    genger: "unisex",
    category: "Oriental",
    stock: 3,
    description: "Насичений солодкий аромат із відтінком амбри.",
    image_url: "/images/mfk-baccarat-rouge-540.jpg",
  },
  {
    id: 4,
    name: "Black Opium",
    price: 3650,
    brand: "Yves Saint Laurent",
    volume: 50,
    genger: "female",
    category: "Oriental",
    stock: 15,
    description: "Глибокий вечірній аромат із нотами кави та ванілі.",
    image_url: "/images/ysl-black-opium.jpg",
  },
  {
    id: 5,
    name: "Vanilla",
    price: 1000,
    brand: "Zara",
    volume: 100,
    genger: "unisex",
    category: "Sweet",
    stock: 30,
    description: "М'який ванільний аромат на щодень.",
    image_url: "/images/zara-vanilla.jpg",
  },
  {
    id: 6,
    name: "Chanel Eau Fraîche",
    price: 5200,
    brand: "Chanel",
    volume: 100,
    genger: "female",
    category: "Fresh",
    stock: 0,
    description: "Легкий і свіжий аромат для теплої пори року.",
    image_url: "/images/chanel-eau-fraiche.jpg",
  },
];