import { StrictMode} from 'react';
import { createRoot } from 'react-dom/client';
import './index.css';
import { BrowserRouter } from "react-router-dom";
import App from './App.jsx';
import WaterWaveWrapper from './component/waterwraper.jsx'; 

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <WaterWaveWrapper
      imageUrl=""
      dropRadius={4}
      perturbance={3}
      resolution={2048}
      
    >
      {() => <div className='h-full '>
        <BrowserRouter>
        <App />
        </BrowserRouter>
        
        </div>}
    </WaterWaveWrapper>
  </StrictMode>
);