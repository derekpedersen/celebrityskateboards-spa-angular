import { BrowserModule } from '@angular/platform-browser';
import { NgModule, ModuleWithProviders } from '@angular/core';
import { BrowserAnimationsModule } from '@angular/platform-browser/animations';
import { CommonModule } from '@angular/common';
import { provideHttpClient, withInterceptorsFromDi, withXhr } from '@angular/common/http';

import { ApiService } from '../api/api.service';
import { SkateparkService } from '../skateparks/skatepark.service';

import { MatButtonModule } from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';
import { MatExpansionModule } from '@angular/material/expansion';
import { MatIconModule } from '@angular/material/icon';
import { MatListModule } from '@angular/material/list';
import { MatMenuModule } from '@angular/material/menu';
import { MatProgressBarModule } from '@angular/material/progress-bar';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { MatSidenavModule } from '@angular/material/sidenav';
import { MatToolbarModule } from '@angular/material/toolbar';

@NgModule({ declarations: [],
    bootstrap: [],
    exports: [
        CommonModule,
        BrowserModule,
        BrowserAnimationsModule,
        MatButtonModule,
        MatCardModule,
        MatIconModule,
        MatExpansionModule,
        MatMenuModule,
        MatToolbarModule,
        MatProgressSpinnerModule,
        MatListModule,
        MatSidenavModule,
        MatProgressBarModule
    ], imports: [CommonModule,
        BrowserModule,
        BrowserAnimationsModule,
        MatButtonModule,
        MatCardModule,
        MatIconModule,
        MatExpansionModule,
        MatMenuModule,
        MatToolbarModule,
        MatProgressSpinnerModule,
        MatListModule,
        MatSidenavModule,
        MatProgressBarModule], providers: [
        ApiService,
        SkateparkService,
        provideHttpClient(withXhr(), withInterceptorsFromDi())
    ] })

export class SharedModule {
  static forRoot(): ModuleWithProviders<SharedModule> {
    return {
      ngModule: SharedModule,
      providers: [
       SkateparkService
      ]
    };
  }
}
