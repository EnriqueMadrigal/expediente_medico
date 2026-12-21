import { ComponentFixture, TestBed } from '@angular/core/testing';

import { EditObstetricos } from './edit-obstetricos';

describe('EditObstetricos', () => {
  let component: EditObstetricos;
  let fixture: ComponentFixture<EditObstetricos>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [EditObstetricos]
    })
    .compileComponents();

    fixture = TestBed.createComponent(EditObstetricos);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
