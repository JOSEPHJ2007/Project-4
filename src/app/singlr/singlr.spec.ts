import { ComponentFixture, TestBed } from '@angular/core/testing';
import { Singlr } from './singlr';

describe('Singlr', () => {
  let component: Singlr;
  let fixture: ComponentFixture<Singlr>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Singlr],
    }).compileComponents();

    fixture = TestBed.createComponent(Singlr);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
