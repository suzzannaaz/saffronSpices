import { createRoot } from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';
import { StoreProvider } from './context/store';
import App from './App';
import './css/index.css';
createRoot(document.getElementById('root')).render(<BrowserRouter><StoreProvider><App/></StoreProvider></BrowserRouter>);
