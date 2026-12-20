import {hydrateRoot} from 'react-dom/client';
import {App} from './App';
const root=document.getElementById('archive');
const app=<App page={root.dataset.page}/>;
hydrateRoot(root,app);
