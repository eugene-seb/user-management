import { inject, Injectable } from '@angular/core';
import { Observable, map } from 'rxjs';
import { ApiService } from '../../../core/services/api.service';
import { User, CreateUserDto, UpdateUserDto, UserFilters } from '../models/user.model';
import { PagedResult } from '../../../shared/types/pagination.types';

@Injectable({ providedIn: 'root' })
export class UserService {
  private readonly api = inject(ApiService);

  getUsers(
    page: number = 1,
    perPage: number = 5,
    filters?: UserFilters
  ): Observable<PagedResult<User>> {
    const params: Record<string, string | number> = {
      _page: page,
      _per_page: perPage
    };

    if (filters?.role)   params['role']   = filters.role;
    if (filters?.status) params['status'] = filters.status;
    if (filters?.search) params['email']  = filters.search;

    // json-server v1 returns { data, items, pages, first, last, prev, next }
    return this.api.get<any>('users', params).pipe(
      map(res => ({
        data: res.data ?? [],
        total: res.items ?? 0,
        page,
        perPage
      }))
    );
  }

  getUserById(id: string): Observable<User> {
    return this.api.get<User>(`users/${id}`);
  }

  createUser(dto: CreateUserDto): Observable<User> {
    const user = {
      ...dto,
      createdAt: new Date().toISOString().split('T')[0]
    };
    return this.api.post<User>('users', user);
  }

  updateUser(id: string, dto: UpdateUserDto): Observable<User> {
    return this.api.patch<User>(`users/${id}`, dto);
  }

  deleteUser(id: string): Observable<void> {
    return this.api.delete<void>(`users/${id}`);
  }
}