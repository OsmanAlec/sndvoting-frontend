import { ComponentFixture, TestBed } from '@angular/core/testing';
import { Button } from './button';
import { ComponentRef } from '@angular/core';
import { provideRouter } from '@angular/router'; 

describe('Button', () => {
  let component: Button;
  let fixture: ComponentFixture<Button>;
  let componentRef: ComponentRef<Button>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Button],
      providers: [provideRouter([])]
    }).compileComponents();

    fixture = TestBed.createComponent(Button);
    component = fixture.componentInstance;
    componentRef = fixture.componentRef;
    componentRef.setInput("altText", "Pl");
    componentRef.setInput("text", "Placeholder");
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
