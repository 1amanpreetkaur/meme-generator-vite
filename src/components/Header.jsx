import React from 'react';
import './Header.css';

export default function Header() {
  return (
    <header className="navbar navbar-expand-lg bg-primary text-white shadow-sm">
      <div className="container-fluid px-4">
        <div className="navbar-brand d-flex align-items-center">
          <div className="me-3">
            <div className="meme-icon bg-white text-primary rounded-circle d-flex align-items-center justify-content-center">
              😂
            </div>
          </div>
          <div>
            <h1 className="m-0 fw-bold">Meme Generator</h1>
            <small className="text-light opacity-75">Create hilarious memes in seconds</small>
          </div>
        </div>
      </div>
    </header>
  );
}