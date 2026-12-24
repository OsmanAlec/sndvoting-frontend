import { ComponentFixture, TestBed } from '@angular/core/testing';
import { VoteFlow } from './vote-flow';
import { provideRouter } from '@angular/router';

describe('VotingPage', () => {
  let component: VoteFlow;
  let fixture: ComponentFixture<VoteFlow>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [VoteFlow],
      providers: [provideRouter([])]
    }).compileComponents();

    fixture = TestBed.createComponent(VoteFlow);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
