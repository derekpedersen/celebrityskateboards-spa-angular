import { waitForAsync, ComponentFixture, TestBed } from '@angular/core/testing';

import { CitiesComponent } from './cities.component';
import { NO_ERRORS_SCHEMA, provideZoneChangeDetection } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { RouterTestingModule } from '@angular/router/testing';
import { of, Subject } from 'rxjs';
import { SharedModule } from '../shared/shared.module';
import { SkateparkService } from '../skateparks/skatepark.service';
import { Skatepark } from '../skateparks/skatepark.model';
import { CityComponent } from './city.component';

describe('CitiesComponent', () => {
  let component: CitiesComponent;
  let fixture: ComponentFixture<CitiesComponent>;
  let response: Subject<Skatepark[]>;
  let service: jasmine.SpyObj<SkateparkService>;

  beforeEach(waitForAsync(() => {
    response = new Subject<Skatepark[]>();
    service = jasmine.createSpyObj('SkateparkService', ['getSkateparksByStateAndCity']);
    service.getSkateparksByStateAndCity.and.returnValue(response);
    TestBed.configureTestingModule({
      declarations: [ CitiesComponent, CityComponent ],
      imports: [SharedModule, RouterTestingModule],
      providers: [
        provideZoneChangeDetection(),
        { provide: ActivatedRoute, useValue: { params: of({ state: 'Washington', city: 'Seattle' }) } },
        { provide: SkateparkService, useValue: service }
      ],
      schemas: [NO_ERRORS_SCHEMA]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(CitiesComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('loads the city selected by the route and accepts an empty result', () => {
    expect(service.getSkateparksByStateAndCity).toHaveBeenCalledWith('Washington', 'Seattle');
    expect(component.isLoading).toBeTrue();
    response.next([]);
    fixture.detectChanges();
    expect(component.cities.get('Seattle')).toEqual([]);
    expect(component.open('seattle')).toBeTrue();
    expect(component.isLoading).toBeFalse();
  });

  it('stops loading after an API failure', () => {
    response.error('City request failed');
    expect(component.errorMessage).toBe('City request failed');
    expect(component.isLoading).toBeFalse();
  });

  it('retains skatepark list items when their order changes', () => {
    const cityFixture = TestBed.createComponent(CityComponent);
    const first = { name: 'First Park' } as Skatepark;
    const second = { name: 'Second Park' } as Skatepark;
    cityFixture.componentInstance.skateparks = [first, second];
    cityFixture.detectChanges();
    const originalButtons = Array.from(cityFixture.nativeElement.querySelectorAll('button'));
    expect(originalButtons.length).toBe(2);

    cityFixture.componentInstance.skateparks = [second, first];
    cityFixture.detectChanges();
    const reorderedButtons = Array.from(cityFixture.nativeElement.querySelectorAll('button'));
    expect(reorderedButtons[0]).toBe(originalButtons[1]);
    expect(reorderedButtons[1]).toBe(originalButtons[0]);
  });
});
