import { ApplicationConfig, provideBrowserGlobalErrorListeners } from '@angular/core';

// the cut off point for education shown in the timeline section
export const TIMELINE_FROM_YEAR = 2019;

// the width of every skills bar, in years. Keep it above the longest skill so its label fits after the bar
export const SKILLS_MAX_YEARS = 4;

export const appConfig: ApplicationConfig = {
  providers: [
    provideBrowserGlobalErrorListeners(),
  ]
};
