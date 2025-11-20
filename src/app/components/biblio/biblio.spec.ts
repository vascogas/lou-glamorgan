import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Biblio } from './biblio';

describe('Biblio', () => {
  let component: Biblio;
  let fixture: ComponentFixture<Biblio>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Biblio]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Biblio);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
