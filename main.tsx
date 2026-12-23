import React from 'react';
import {createRoot} from 'react-dom/client';
import Home from './app/page';
import './app/globals.css';
import './app/theme.css';
import './app/editorial.css';
import './app/storefront.css';
import './app/storefront-overrides.css';
createRoot(document.getElementById('root')!).render(<React.StrictMode><Home/></React.StrictMode>);
