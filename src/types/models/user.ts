import { type UserData, type UserResponse } from 'src/types/user';

export default class User implements UserInterface {
  id: number | string | null;
  name: string | null;
  email: string | null;
  role: string | null;

  constructor(data?: UserResponse) {
    this.id = data?.id || null;
    this.name = data?.attributes.name || null;
    this.email = data?.attributes.email || null;
    this.role = data?.attributes.role || null;
  }
}

export interface UserInterface extends UserData {
  id: number | string | null;
}
