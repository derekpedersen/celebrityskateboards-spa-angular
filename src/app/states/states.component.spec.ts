import { waitForAsync, ComponentFixture, TestBed } from '@angular/core/testing';

import { StatesComponent } from './states.component';
import { NO_ERRORS_SCHEMA, provideZoneChangeDetection } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { RouterTestingModule } from '@angular/router/testing';
import { of, Subject } from 'rxjs';
import { SharedModule } from '../shared/shared.module';
import { SkateparkService } from '../skateparks/skatepark.service';
import { Cities } from '../cities/city.model';

describe('StatesComponent', () => {
  let component: StatesComponent;
  let fixture: ComponentFixture<StatesComponent>;
  let response: Subject<Cities>;
  let service: jasmine.SpyObj<SkateparkService>;

  beforeEach(waitForAsync(() => {
    response = new Subject<Cities>();
    service = jasmine.createSpyObj('SkateparkService', ['getSkateparksGroupedByCityWithinState']);
    service.getSkateparksGroupedByCityWithinState.and.returnValue(response);
    TestBed.configureTestingModule({
      declarations: [ StatesComponent ],
      imports: [SharedModule, RouterTestingModule],
      providers: [
        provideZoneChangeDetection(),
        { provide: ActivatedRoute, useValue: { params: of({ state: 'Washington' }) } },
        { provide: SkateparkService, useValue: service }
      ],
      schemas: [NO_ERRORS_SCHEMA]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(StatesComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('loads the state selected by the route', () => {
    expect(service.getSkateparksGroupedByCityWithinState).toHaveBeenCalledWith('Washington');
    expect(component.isLoading).toBeTrue();
    const cities: Cities = new Map();
    response.next(cities);
    fixture.detectChanges();
    expect(component.states.get('Washington')).toBe(cities);
    expect(component.open('washington')).toBeTrue();
    expect(component.isLoading).toBeFalse();
  });

  it('stops loading after an API failure', () => {
    response.error('State request failed');
    expect(component.errorMessage).toBe('State request failed');
    expect(component.isLoading).toBeFalse();
  });
});
