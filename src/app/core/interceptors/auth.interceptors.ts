import { HttpInterceptorFn, HttpRequest } from '@angular/common/http';
import { catchError, switchMap, throwError } from 'rxjs';
import { inject } from '@angular/core';
import { AuthCustomService } from '../auth/auth-custom.service';
import { environment } from '../../../environments/environment';

function withToken(req: HttpRequest<unknown>, token: string | null): HttpRequest<unknown> {
  return token ? req.clone({ setHeaders: { Authorization: `Bearer ${token}` } }) : req;
}

function isAuthPath(url: string): boolean {
  const authPaths = ['/auth/login', '/auth/register', '/auth/refresh', '/auth/logout'];
  return authPaths.some(path => url.startsWith(`${environment.apiUri}${path}`));
}

export const AuthInterceptor: HttpInterceptorFn = (req, next) => {
  const authService = inject(AuthCustomService);

  if (!req.url.startsWith(environment.apiUri)) {
    return next(req);
  }

  return next(withToken(req, authService.token)).pipe(
    catchError((err) => {
      console.log('Request failed ' + err.status);

      if (err.status === 401 && !isAuthPath(req.url)) {
        return authService.refresh().pipe(
          catchError(() => {
            authService.logout();
            return throwError(() => err);
          }),
          switchMap(newToken => next(withToken(req, newToken)))
        );
      }

      return throwError(() => err);
    })
  );
};