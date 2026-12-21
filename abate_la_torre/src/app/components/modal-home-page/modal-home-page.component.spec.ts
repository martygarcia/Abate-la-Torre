import { provideIonicAngular } from '@ionic/angular';
import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ModalHomePageComponent } from './modal-home-page.component';

describe('ModalHomePageComponent', () => {
  let component: ModalHomePageComponent;
  let fixture: ComponentFixture<ModalHomePageComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({ providers: [provideIonicAngular()] });
    fixture = TestBed.createComponent(ModalHomePageComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
