import React from 'react'
import './UrlShortener.css'
import { useState } from 'react'
import axios from 'axios'

const UrlShortener = () => {
    const [originalUrl, setOriginalUrl] = useState('')
    const [shortURL, setShortURL] = useState('')
    
    const handleSubmit = async (e)=>{
        e.preventDefault();
        if(!originalUrl){
            alert("Please enter a URL to shorten.");
            return;
        }

        try{
            new URL(originalUrl);
        }catch{
            alert("Invalid URL");
            return;
        }
        
        try{
            const response = await axios.post(`${import.meta.env.VITE_API_URL}/shorten`,{originalURL: originalUrl})
            console.log("Response:", response.data);
            setShortURL(response.data.shortURL);

        }catch (error){
            console.error("Error shortening URL:", error);
        }
    }

        
    
  return (
    <div className="url-shortener">
      <h1 className='title'>URL Shortener</h1>
      <form onSubmit={handleSubmit}>
        <div className='input-container'>
            <input type="text" placeholder="Enter URL to shorten" value={originalUrl} onChange={(e)=> setOriginalUrl(e.target.value)}/>
        <button type="submit">Shorten</button>
        </div>
        
      </form>

      {shortURL && (
        <div className="result">
          <p>Shortened URL:</p>
          <a href={shortURL} target="_blank" rel="noopener noreferrer">{shortURL}</a>
        </div>
      )}
    </div>
  )
}

export default UrlShortener
