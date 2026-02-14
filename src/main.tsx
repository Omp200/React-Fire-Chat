import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import { FirebaseAppProvider } from 'reactfire';
import App from './App.tsx'
import { firebaseConfig } from './config/FireBase.ts';
import { FireBaseService } from './config/FireBaseService.tsx';
import { BrowserRouter } from "react-router";

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <FirebaseAppProvider firebaseConfig={firebaseConfig}>
        <FireBaseService>
          <BrowserRouter>
            <App />
          </BrowserRouter>
        </FireBaseService>
    </FirebaseAppProvider>

  </StrictMode>,
)
