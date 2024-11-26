import { ComponentFixture, TestBed } from '@angular/core/testing';

import { GstServicesComponent } from './gst-services.component';

describe('GstServicesComponent', () => {
  let component: GstServicesComponent;
  let fixture: ComponentFixture<GstServicesComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [GstServicesComponent]
    });
    fixture = TestBed.createComponent(GstServicesComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
