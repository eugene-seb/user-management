export type UserRole = 'admin' | 'viewer';
export type UserStatus = 'active' | 'inactive';

export interface User {
  id: string;
  firstName: string;
  lastName: string;
  email: string;
  role: UserRole;
  status: UserStatus;
  createdAt: string;
}

export interface CreateUserDto {
  firstName: string;
  lastName: string;
  email: string;
  role: UserRole;
  status: UserStatus;
}

export interface UpdateUserDto extends Partial<CreateUserDto> {}

export interface UserFilters {
  role?: UserRole;
  status?: UserStatus;
  search?: string;
}