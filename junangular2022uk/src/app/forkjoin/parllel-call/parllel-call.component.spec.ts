import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ParllelCallComponent } from './parllel-call.component';

describe('ParllelCallComponent', () => {
  let component: ParllelCallComponent;
  let fixture: ComponentFixture<ParllelCallComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ ParllelCallComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(ParllelCallComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
