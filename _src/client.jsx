import {hydrateRoot} from 'react-dom/client';
import {App} from './App';
const root=document.getElementById('archive');
hydrateRoot(root,<App page={root.dataset.page}/>);
