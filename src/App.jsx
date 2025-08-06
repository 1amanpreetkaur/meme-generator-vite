import React from 'react';
import Header from './components/Header';
import MainMeme from './components/MainMeme';
import 'bootstrap/dist/css/bootstrap.min.css';

export default function App() {
  return (
    <div className="App min-vh-100 bg-white">
      <Header />
      <MainMeme />
    </div>
  );
}