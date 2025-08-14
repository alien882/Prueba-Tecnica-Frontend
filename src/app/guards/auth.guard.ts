import {CanActivateFn, Router} from '@angular/router';
import {inject} from '@angular/core';
import {AuthService} from '../services/auth.service';
import {catchError, Observable, of, switchMap} from 'rxjs';
import {jwtDecode, JwtPayload} from 'jwt-decode';

interface TokenPayload extends JwtPayload {
  exp?: number;
}

export const authGuard: CanActivateFn = (route, state): Observable<boolean> => {
  const authService = inject(AuthService);
  const router = inject(Router);

  return of(authService.getToken()).pipe(
    switchMap(token => {
      if (!token) {
        return router.navigate(['/login']).then(() => false);
      }

      try {
        const decoded = jwtDecode<TokenPayload>(token);
        const currentTime = Math.floor(Date.now() / 1000); // Current time in seconds

        if (decoded.exp && decoded.exp > currentTime) {
          return of(true); // Token is valid and not expired
        } else {
          authService.logout(); // Clear expired token
          return router.navigate(['/login']).then(() => false);
        }
      } catch (error) {
        console.error('Token decode error:', error);
        authService.logout(); // Clear invalid token
        return router.navigate(['/login']).then(() => false);
      }
    }),
    catchError(err => {
      console.error('Guard error:', err);
      authService.logout();
      return router.navigate(['/login']).then(() => false);
    })
  );
};
