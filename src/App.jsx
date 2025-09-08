import React from 'react';
import './App.css';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { Toaster } from 'react-hot-toast';
import Page1 from './Pages/Page1';
import Page2 from './Pages/Page2';

function App() {
  return (
    <>
      <Toaster
        position="top-right"
        toastOptions={{
          success: {
            theme: {
              primary: '#4aed88',
            },
          },
        }}
      />

      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Page1 />} />
          <Route path="/editor/:roomId" element={<Page2 />} />
        </Routes>
      </BrowserRouter>
    </>
  );
}

export default App;
