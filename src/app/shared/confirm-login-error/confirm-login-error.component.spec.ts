import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { ConfirmLoginErrorComponent } from './confirm-login-error.component';

describe('ConfirmLoginErrorComponent', () => {
  let component: ConfirmLoginErrorComponent;
  let fixture: ComponentFixture<ConfirmLoginErrorComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ ConfirmLoginErrorComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(ConfirmLoginErrorComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
