import './theme';
import './locale';
import {hydrateRoot} from 'react-dom/client';
import {App} from './App';

export function hydrate(Page) {
  const root = document.getElementById('archive');
  hydrateRoot(root, <App page={root.dataset.page} Page={Page}/>);
}
