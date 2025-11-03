import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { Provider } from 'react-redux';
import { store } from './store';

import Navbar from './components/Navbar';
import Home from './components/Home';
import Categories from './components/Categories';
import Engineering from './components/Engineering';
import ArtsAndScience from './components/ArtsAndScience';
import Medical from './components/Medical';
import Contact from './components/Contact';
import Footer from './components/Footer';
import Login from './components/Login';

const App = () => {
  return (
    <Provider store={store}>
      <BrowserRouter>
        <Navbar />
        <div className="content-wrapper">
          <div className="main-content">
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/categories" element={<Categories />}>
                <Route path="engineering" element={<Engineering />} />
                <Route path="artsandscience" element={<ArtsAndScience />} />
                <Route path="medical" element={<Medical />} />
              </Route>
              <Route path="/contact" element={<Contact />} />
              <Route path="/login" element={<Login />} />
            </Routes>
          </div>
          <Footer />
        </div>
      </BrowserRouter>
    </Provider>
  );
};

export default App;
