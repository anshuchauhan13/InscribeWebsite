import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Layout from '../src/Layout';
import HomePage from './Pages/HomePage';
import './App.css';
import './index.css';

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Layout />}>
          <Route index element={<HomePage />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;