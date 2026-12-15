import { configureTextBuilder } from 'troika-three-text';
import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import App from './App.jsx';
configureTextBuilder({defaultFontURL:'/fonts/CabinSketch-Regular.ttf'});
createRoot(document.getElementById('root')).render(<StrictMode><App /></StrictMode>);
