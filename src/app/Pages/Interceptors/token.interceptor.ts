import { inject, PLATFORM_ID } from '@angular/core';
import { HttpInterceptorFn } from '@angular/common/http';
import { isPlatformBrowser } from '@angular/common';

export const tokenInterceptor: HttpInterceptorFn = (req, next) => {
  debugger
  //  const platformId = inject(PLATFORM_ID);
  // var token = '';
  
  // if (isPlatformBrowser(platformId)) {
  //   token = localStorage.getItem('AngularToken') || '';
  // }
  const token = (typeof window !== 'undefined' && localStorage)
  ? localStorage.getItem('AngularToken')
  : null;
  const newReq = req.clone({
    setHeaders:{
      Authorization: `Bearer ${token}`
    }
  })
  return next(newReq);
};
