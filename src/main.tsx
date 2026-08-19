import { createElement, StrictMode } from 'react';
import ReactDOM from 'react-dom/client';
import App from './App.tsx';
// @ts-expect-error CSS files are handled by the bundler.
import './index.css';

ReactDOM.createRoot(document.getElementById('root')!).render(
  createElement(StrictMode, null, createElement(App)),
);
