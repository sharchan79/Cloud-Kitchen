
export interface IMenuItem {
  id: number;
  name: string;
  price: number;
  description: string;
  image: string;
}

export interface IMenuCategory {
  id: number;
  name: string;
  description?: string;
  items: IMenuItem[];
}

export interface ICartItem extends IMenuItem {
  quantity: number;
}
