import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Layout from './components/Layout';
import HeroSection from './components/HeroSection';
import ProjectLibrary from './components/ProjectLibrary';
import StudioPage from './components/StudioPage';
import EnquirePage from './components/EnquirePage';

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<Layout />}>
          <Route path="/" element={<HeroSection />} />
          <Route path="/projects" element={<ProjectLibrary />} />
          <Route path="/studio" element={<StudioPage />} />
          <Route path="/enquire" element={<EnquirePage />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;