import { ApplicationConfig, provideBrowserGlobalErrorListeners } from '@angular/core';

// the cut off point for education shown in the timeline section
export const TIMELINE_FROM_YEAR = 2019;

export const appConfig: ApplicationConfig = {
  providers: [
    provideBrowserGlobalErrorListeners(),
  ]
};
