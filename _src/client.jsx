import {createRoot,hydrateRoot} from 'react-dom/client';
import {App} from './App';
const root=document.getElementById('archive');
const app=<App page={root.dataset.page}/>;
if (root.hasChildNodes()) hydrateRoot(root,app);
else createRoot(root).render(app);
