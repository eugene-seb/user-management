import { HttpInterceptorFn } from '@angular/common/http';
import { finalize, tap } from 'rxjs';

export const logginInterceptor: HttpInterceptorFn = (req, next) => {
  const started = Date.now();
  console.log(`[HTTP] ▶ ${req.method} ${req.url}`);

  return next(req).pipe(
    tap({
      error: (err) => console.error(`[HTTP] ✗ ${req.method} ${req.url}`, err),
    }),
    finalize(() => {
      const elapsed = Date.now() - started;
      console.log(`[HTTP] ✓ ${req.method} ${req.url} — ${elapsed}ms`);
    }),
  );
};
