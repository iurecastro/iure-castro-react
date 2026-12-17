import React from 'react';
import { ThemeProvider } from './contexts/ThemeContext';
import Header from './components/Header/Header';
import About from './sections/About/About';
import Resume from './sections/Resume/Resume';
import Portfolio from './sections/Portfolio/Portfolio';
import Interests from './sections/Interests/Interests';
import Contact from './sections/Contact/Contact';
import Footer from './components/Footer/Footer';
import './App.css';


function App() {
  return (
    <ThemeProvider>
      <div className="App">
        <Header />
        <main>
          <About />
          <Resume />
          <Portfolio />
          <Interests />
          <Contact />
        </main>
        <Footer />
      </div>
    </ThemeProvider>
  );
}

export default App;
