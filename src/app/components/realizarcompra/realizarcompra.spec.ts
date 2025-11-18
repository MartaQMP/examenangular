import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Realizarcompra } from './realizarcompra';

describe('Realizarcompra', () => {
  let component: Realizarcompra;
  let fixture: ComponentFixture<Realizarcompra>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Realizarcompra]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Realizarcompra);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
