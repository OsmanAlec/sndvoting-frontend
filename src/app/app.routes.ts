import { Routes } from '@angular/router';
import { VoteFlow } from './features/vote/vote-flow';

export const routes: Routes = [
    {
        title: "Vote",
        path: "vote",
        component: VoteFlow
    }
];
