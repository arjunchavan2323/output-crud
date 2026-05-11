import { ComponentFixture, TestBed } from '@angular/core/testing';

import { GetconformationComponent } from './getconformation.component';

describe('GetconformationComponent', () => {
  let component: GetconformationComponent;
  let fixture: ComponentFixture<GetconformationComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ GetconformationComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(GetconformationComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
