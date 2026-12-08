import { waitForAsync, ComponentFixture, TestBed } from '@angular/core/testing';

import { CitiesComponent } from './cities.component';
import { NO_ERRORS_SCHEMA } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { RouterTestingModule } from '@angular/router/testing';
import { of, Subject } from 'rxjs';
import { SharedModule } from '../shared/shared.module';
import { SkateparkService } from '../skateparks/skatepark.service';
import { Skatepark } from '../skateparks/skatepark.model';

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
      declarations: [ CitiesComponent ],
      imports: [SharedModule, RouterTestingModule],
      providers: [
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
});
