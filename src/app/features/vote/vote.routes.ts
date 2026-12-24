import { Routes } from '@angular/router';
import { ConnectionPage } from './pages/connection-page/connection-page';

export const voteFlowRoutes: Routes = [
    {
        path: "vote/connect",
        component: ConnectionPage
    }
];
