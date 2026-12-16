import { TestBed, waitForAsync } from '@angular/core/testing';
import { AppComponent } from './app.component';
import { NgZone, NO_ERRORS_SCHEMA, provideZoneChangeDetection } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Subject } from 'rxjs';
import { SkateparkService } from './skateparks/skatepark.service';
import { States } from './states/state.model';
describe('AppComponent', () => {
  let response: Subject<States>;

  beforeEach(waitForAsync(() => {
    response = new Subject<States>();
    TestBed.configureTestingModule({
      imports: [CommonModule],
      declarations: [
        AppComponent
      ],
      providers: [provideZoneChangeDetection(), {
        provide: SkateparkService,
        useValue: { getSkateparksGroupedByState: () => response }
      }],
      schemas: [ NO_ERRORS_SCHEMA ]
    }).compileComponents();
  }));
  it('should create the app', waitForAsync(() => {
    const fixture = TestBed.createComponent(AppComponent);
    const app = fixture.debugElement.componentInstance;
    expect(app).toBeTruthy();
  }));
  it(`should have as title 'app'`, waitForAsync(() => {
    const fixture = TestBed.createComponent(AppComponent);
    const app = fixture.debugElement.componentInstance;
    expect(app.title).toEqual('app');
  }));

  it('shows loading until states arrive', () => {
    const fixture = TestBed.createComponent(AppComponent);
    fixture.detectChanges();
    expect(fixture.componentInstance.isLoading).toBeTrue();
    expect(fixture.nativeElement.querySelector('.overlay')).toBeTruthy();

    const states: States = new Map();
    response.next(states);
    fixture.detectChanges();
    expect(fixture.componentInstance.states).toBe(states);
    expect(fixture.componentInstance.isLoading).toBeFalse();
    expect(fixture.nativeElement.querySelector('.overlay')).toBeNull();
  });

  it('stops loading and preserves API failures', () => {
    const fixture = TestBed.createComponent(AppComponent);
    fixture.detectChanges();
    response.error('Unable to load skateparks');
    fixture.detectChanges();
    expect(fixture.componentInstance.errorMessage).toBe('Unable to load skateparks');
    expect(fixture.componentInstance.isLoading).toBeFalse();
    expect(fixture.nativeElement.querySelector('.overlay')).toBeNull();
  });

  it('updates the loading view after an asynchronous response inside NgZone', async () => {
    const fixture = TestBed.createComponent(AppComponent);
    fixture.autoDetectChanges();
    expect(fixture.nativeElement.querySelector('.overlay')).toBeTruthy();
    const zone = TestBed.inject(NgZone);
    await zone.run(() => Promise.resolve().then(() => {
      expect(NgZone.isInAngularZone()).toBeTrue();
      response.next(new Map());
    }));
    await fixture.whenStable();
    expect(fixture.componentInstance.isLoading).toBeFalse();
    expect(fixture.nativeElement.querySelector('.overlay')).toBeNull();
  });
});
