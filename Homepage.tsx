"use client"
import "./homepage~stylesheet.css"
import "./Header.css"
import "./Footer.css"
import { useState } from "react";

export default function HomePage(){
  const[hovering,setHovering] = useState(false);



  return <div>
<header className="navbar">
    <nav className="nav-links">
      <a href="homepage.html">Home</a>
      <a href="catalog.html">Catalog</a>
      <a href="portfolio.html">Portfolio</a>
      <a href="AboutUsPage.html">About Us</a>
    </nav>

    <a href="homepage.html" className="nav-logo">
      <img src="/assets/logo-small.png" alt="RinRobou Studios" />
    </a>

    <div className="nav-icons">
      <a href="login.html">
        <button className="icon-button" aria-label="Account">
                <svg
                    width="16"
                    height="16"
                    strokeWidth="1"
                    viewBox="0 0 24 24"
                    aria-hidden="true"
                    xmlns="http://www.w3.org/2000/svg"
                >
                    <circle cx="12" cy="8" r="3.5"></circle>
                    <path d="M5 20c.8-3.5 3.2-5.5 7-5.5s6.2 2 7 5.5"></path>
                </svg>
        </button>
        </a>
      <a href="SearchResultsPage.html">
        <button aria-label="Search">
          <svg 
              xmlns="http://www.w3.org/2000/svg" 
              width="16" 
              height="16" 
              fill="none" 
              stroke="currentColor" 
              strokeWidth="2" 
              strokeLinecap="round" 
              strokeLinejoin="round" 
              viewBox="0 0 24 24"
            >
              <circle cx="11" cy="11" r="8"></circle>
              <line x1="21" y1="21" x2="16.65" y2="16.65"></line>
            </svg>
        </button>
      </a>
      <a href="checkout.html">
        <button aria-label="Shopping cart">
          <svg 
              xmlns="http://www.w3.org/2000/svg" 
              width="16" height="16" 
              viewBox="0 0 24 24" 
              fill="none" 
              stroke="currentColor" 
              strokeWidth="2" 
              strokeLinecap="round" 
              strokeLinejoin="round"
          >
            <circle cx="8" cy="21" r="1"></circle>
            <circle cx="19" cy="21" r="1"></circle>
            <path d="M2.05 2.05h2l2.66 12.42a2 2 0 0 0 2 1.58h9.78a2 2 0 0 0 1.95-1.57l1.65-7.43H5.12"></path>
          </svg>
        </button>
      </a>
      
    </div>
</header>
<div className="MainHomePage">
  <div className="MainUpper">
        <div className = "logoContainer">
          <img className="MainLogo" src="/assets/logo-large.png"/>
        </div>
        <h1 className = "hook">Your Favorite Comfy Art Duo</h1>
  </div>
<div className="MainLower">
          <div className ="sectionsContainer" id="Commissions">
        <div className = "redirectSections">
            <a href= "/commission/commission.html" className = "mainSection">
                <img className="ImageHooks" src="/assets/LeagueOfLegendsFanart.png"/>
                <div className="redirectText">ORDER A COMMISSION TODAY</div>
            </a>
            <div className="sideSection">
                <h1>Have an Idea? <br/> We do Commisions</h1>
            </div> 
        </div>
    </div>
    <section className ="sectionsContainer" id="shop">
        <div className = "redirectSections">
            <div className="sideSection">
                <h1>Like our Style? <br/> Shop Our Products</h1>
            </div> 
            <a href= "/catalog.html" className = "mainSection">
                <img className="ImageHooks" src="/assets/butler-mage.png"/>
                <div className="redirectText">SHOP OUR PRODUCTS</div>
            </a>
            
        </div>
    </section>
</div>
<div className="MainLowerAbout">
            <section className ="sectionsContainer" id="AboutUs">
        <div className = "redirectAboutSections">
            <a href= "/src/pages/AboutUsPage.html" className="aboutSection">
                <img className="ImageHooksAbout" src="/assets/footer-art.png"/>
                <div className="redirectText">ABOUT US</div>
            </a> 
            <a href= "/portfolio.html" className = "aboutSection">
                <img className="ImageHooksAbout" src="/assets/Portfolio.png"/>
                <div className="redirectText">OUR PORTFOLIO</div>
            </a>
        </div>
      </section>
    </div>
    
</div>
<footer className="footer" id="about">
    <div className="footer-brand">
      <img
        src="/assets/logo-large.png"
        alt="RinRobou Studios"
        className="footer-logo"
      />

      <div className="footer-columns">
        <div>
          <strong>(951)-208-5524</strong>
          <p>rinroboustudios@gmail.com</p>
          <p>Burbank, CA</p>
        </div>

        <div>
          <strong>Business Hours</strong>
          <p>MONDAY - FRIDAY</p>
          <p>9:00 AM - 5:00 PM</p>
        </div>
      </div>

      <div className="social-links">
        <a href="#" aria-label="X">X</a>
        <a href="#" aria-label="Instagram">◎</a>
        <a href="#" aria-label="Pinterest">P</a>
      </div>
    </div>

    <img
      src="/assets/footer-art.png"
      alt="RinRobou character artwork"
      className="footer-art"
    />

    <small>©2027 RinRobou Studios, All Rights Reserved</small>
</footer>
</div>
}