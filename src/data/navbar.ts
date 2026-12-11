export interface NavbarType {
  name: string;
  url: string;
}

export const data: NavbarType[] = [
  {
    name: "Home",
    url: "/",
  },
  {
    name: "Products",
    url: "/products",
  },
  {
    name: "Categories",
    url: "/categories",
  },
  {
    name: "About",
    url: "/about",
  },
];