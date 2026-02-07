import {Role} from '@features/auth/models/role.model';

export interface User {
  id: string;
  email: string;
  firstName: string;
  lastName: string;
  role: Role;
}
