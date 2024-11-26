import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SezServicesComponent } from './sez-services.component';

describe('SezServicesComponent', () => {
  let component: SezServicesComponent;
  let fixture: ComponentFixture<SezServicesComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [SezServicesComponent]
    });
    fixture = TestBed.createComponent(SezServicesComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
