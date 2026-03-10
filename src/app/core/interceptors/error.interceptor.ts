import { HttpErrorResponse, HttpInterceptorFn } from '@angular/common/http';
import { inject } from '@angular/core';
import { Router } from '@angular/router';
import { catchError, throwError } from 'rxjs';

export const errorInterceptor: HttpInterceptorFn = (req, next) => {
  const router = inject(Router);

  return next(req).pipe(
    catchError((error: HttpErrorResponse) => {
      switch (error.status) {
        case 401:
          router.navigate(['/login']);
          break;
        case 403:
          console.warn('[ErrorInterceptor] Forbidden — insufficient role');
          break;
        case 404:
          console.warn('[ErrorInterceptor] Resource not found:', req.url);
          break;
        case 500:
          console.error('[ErrorInterceptor] Server error:', error.message);
          break;
        default:
          console.error('[ErrorInterceptor] Unexpected error:', error);
      }
      return throwError(() => error);
    }),
  );
};
