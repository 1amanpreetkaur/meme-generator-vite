import React, { useState, useEffect } from 'react';
import './MainMeme.css';

export default function MainMeme() {
  const [meme, setMeme] = useState({
    topText: '',
    bottomText: '',
    randomImage: 'http://i.imgflip.com/1bij.jpg'
  });

  const [allMemes, setAllMemes] = useState([]);

  useEffect(() => {
    fetch("https://api.imgflip.com/get_memes")
      .then((response) => response.json())
      .then((data) => setAllMemes(data.data.memes));
  }, []);

  const handleChange = (event) => {
    const { name, value } = event.target;
    setMeme((prevMeme) => ({
      ...prevMeme,
      [name]: value
    }));
  };

  const getMemeImage = () => {
    const randomIndex = Math.floor(Math.random() * allMemes.length);
    const randomMeme = allMemes[randomIndex]?.url;
    if (randomMeme) {
      setMeme((prevMeme) => ({ ...prevMeme, randomImage: randomMeme }));
    }
  };

  return (
    <main className="container-fluid mt-4">
      <div className="row min-vh-100">
        {/* Controls Panel */}
        <div className="col-lg-4 col-md-5 bg-light p-4">
          <div className="sticky-top">
            <h3 className="mb-4 text-center text-primary">🎨 Meme Controls 🎮</h3>
            
            <div className="card shadow-sm mb-4">
              <div className="card-body">
                <h5 className="card-title">✏️ Text Settings</h5>
                
                <div className="form-group mb-3">
                  <label htmlFor="topText" className="form-label fw-bold">🔝 Top Text</label>
                  <input
                    type="text"
                    className="form-control form-control-lg"
                    id="topText"
                    placeholder="Enter something hilarious..."
                    name="topText"
                    value={meme.topText}
                    onChange={handleChange}
                  />
                </div>

                <div className="form-group mb-3">
                  <label htmlFor="bottomText" className="form-label fw-bold">⬇️ Bottom Text</label>
                  <input
                    type="text"
                    className="form-control form-control-lg"
                    id="bottomText"
                    placeholder="...and finish with a punchline!"
                    name="bottomText"
                    value={meme.bottomText}
                    onChange={handleChange}
                  />
                </div>
              </div>
            </div>

            <div className="card shadow-sm">
              <div className="card-body text-center">
                <h5 className="card-title">🎲 Meme Magic Generator</h5>
                <button 
                  className="btn btn-primary btn-lg w-100" 
                  onClick={getMemeImage}
                >
                  � Get Random Meme 🚀
                </button>
                <small className="text-muted d-block mt-2">
                  🌟 Click to discover your next viral sensation! 🌟
                </small>
              </div>
            </div>
          </div>
        </div>

        {/* Meme Preview Panel */}
        <div className="col-lg-8 col-md-7 p-4">
          <div className="text-center">
            <h3 className="mb-4 text-secondary">🎪 Your Meme Masterpiece 🎨</h3>
            <div className="meme-container">
              <div className="position-relative d-inline-block shadow-lg rounded overflow-hidden">
                <img 
                  src={meme.randomImage} 
                  className="img-fluid meme-image" 
                  alt="Meme"
                  style={{ maxHeight: '70vh', width: 'auto' }}
                />
                {meme.topText && (
                  <h2 className="top-text text-white position-absolute w-100 text-center">
                    {meme.topText}
                  </h2>
                )}
                {meme.bottomText && (
                  <h2 className="bottom-text text-white position-absolute w-100 text-center">
                    {meme.bottomText}
                  </h2>
                )}
              </div>
              {(!meme.topText && !meme.bottomText) && (
                <div className="mt-3">
                  <p className="text-muted">👆 Add some text to create your meme! 😄</p>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}