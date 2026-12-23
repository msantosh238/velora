type MenuItem = {
  title: string;
  columns: {
    heading?: string;
    items: string[];
  }[];
  promo?: {
    image: string;
    title: string;
    description: string;
    links: string[];
  };
};

export const megaMenuData: Record<string, MenuItem> = {
  WOMEN: {
    title: "WOMEN",
    columns: [
      {
        heading: "WHAT'S NEW",
        items: ["Bestsellers", "New Arrivals"],
      },
      {
        heading: "CLOTHING",
        items: [
          "Sweatshirts & Sweatpants",
          "Sweat Dresses & Skirts",
          "Activewear",
          "Tops",
          "Bottoms",
          "Sweaters & Cardigans",
          "Dresses & Skirts",
          "T-Shirts & Graphic Tees",
          "Shorts",
          "Sweatshorts",
          "Jackets & Outerwear",
        ],
      },
      {
        heading: "ACCESSORIES",
        items: ["Hats", "Socks", "Bags", "Home"],
      },
      {
        heading: "SHOES & BOOTS",
        items: [],
      },
      {
        heading: "LEATHER GOODS",
        items: ["Leather Bags", "Wallets", "Leather Accessories"],
      },
      {
        heading: "SALE",
        items: [],
      },
      {
        heading: "COLLECTIONS",
        items: [
          "Pit Stops",
          "The Cloud Sweats™",
          "The Original Sweats™",
          "Roots Roam Collection™",
          "Roots Salt & Pepperm™",
          "Canada Collection",
          "Made In Canada",
          "New Balance",
        ],
      },
      {
        heading: "SWEATPANT FIT GUIDE",
        items: [],
      },
    ],
    promo: {
      image:
        "https://images.unsplash.com/photo-1529139574466-a303027c1d8b?auto=format&fit=crop&w=800&q=80",
      title: "New Arrivals",
      description:
        "Go from morning to night with ease in these new essentials.",
      links: ["SHOP WOMEN", "SHOP ACTIVE GUIDE"],
    },
  },

  MEN: {
    title: "MEN",
    columns: [
      {
        heading: "WHAT'S NEW",
        items: ["Bestsellers", "New Arrivals"],
      },
      {
        heading: "CLOTHING",
        items: [
          "Sweatshirts & Sweatpants",
          "Activewear",
          "Tops",
          "Bottoms",
          "T-Shirts & Graphic Tees",
          "Shorts",
          "Sweatshorts",
          "Pants",
          "Jackets & Outerwear",
        ],
      },
      {
        heading: "ACCESSORIES",
        items: ["Hats", "Socks", "Bags"],
      },
      {
        heading: "SHOES & BOOTS",
        items: [],
      },
      {
        heading: "LEATHER GOODS",
        items: ["Leather Bags", "Wallets", "Leather Accessories"],
      },
      {
        heading: "SALE",
        items: [],
      },
      {
        heading: "COLLECTIONS",
        items: [
          "Pit Stops",
          "The Cloud Sweats™",
          "The Original Sweats™",
          "Roots Roam Collection™",
          "Roots Salt & Pepper™",
          "Canada Collection",
          "Made In Canada",
          "New Balance",
        ],
      },
      {
        heading: "SWEATPANT FIT GUIDE",
        items: [],
      },
    ],
    promo: {
      image:
        "https://images.unsplash.com/photo-1617127365659-c47fa864d8bc?auto=format&fit=crop&w=800&q=80",
      title: "New Arrivals",
      description:
        "Our latest styles are lightweight, breathable, and so much more.",
      links: ["SHOP MEN", "SHOP ACTIVE GUIDE"],
    },
  },
  GIFTS: {
    title: "GIFTS",
    columns: [
      {
        heading: "SHOP GIFTS",
        items: [
          "Gifts Under $50",
          "Gifts Under $100",
          "Best Sellers",
          "Gift Cards",
        ],
      },
      {
        heading: "FOR HER",
        items: ["Sweats", "Accessories", "Leather"],
      },
      {
        heading: "FOR HIM",
        items: ["Sweats", "Accessories", "Leather"],
      },
    ],
  },

  LEATHER: {
    title: "LEATHER",
    columns: [
      {
        heading: "LEATHER GOODS",
        items: ["Leather Bags", "Wallets", "Belts", "Leather Accessories"],
      },
      {
        heading: "COLLECTIONS",
        items: ["Classic Leather", "New Arrivals", "Bestsellers"],
      },
    ],
  },

  SALE: {
    title: "SALE",
    columns: [
      {
        heading: "WOMEN",
        items: ["Tops", "Bottoms", "Sweats", "Dresses"],
      },
      {
        heading: "MEN",
        items: ["Tops", "Bottoms", "Sweats", "Jackets"],
      },
      {
        heading: "KIDS",
        items: ["Girls", "Boys", "Accessories"],
      },
    ],
  },
};
