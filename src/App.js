import logo from './logo.svg';
import './App.css';
import Header from './pages/Header';
import f1 from './components/images/logo.png';
import h1 from './components/images/h1.avif';
import h2 from './components/images/h2.avif';
import h3 from './components/images/h3.png';
import h4 from './components/images/h4.avif';
import h5 from './components/images/h5.avif';
import h6 from './components/images/h6.avif';
import h7 from './components/images/h7.avif';
import p1 from './components/images/p1.avif';
import p2 from './components/images/p2.webp';
import p3 from './components/images/p3.jpg';
import Body from './pages/Body';
import Footer from './pages/Footer';
import { Route, Router, Routes } from 'react-router-dom';
import { useState } from 'react';
import { BrowserRouter } from "react-router-dom";
import Subhotel from './Subhotel';
// import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
// import { useNavigate } from "react-router-dom";


function App() {
  // const navigate = useNavigate();
     <Routes>
      {/* <Route path="/" element={<Home />} /> */}
      <Route path="/subhotel" element={<Subhotel />} />
    </Routes>
const hotels = [
  "Hotel persa",
  "Hotel paradise",
  "Oberoi Palace",
  "Trident Suites",
  "Hyatt Residency"
];
const [query, setQuery] = useState("");

  const handleSearch = (e) => {
    setQuery(e.target.value);
  };

  return (
    <div className="App">
       <div style={{ padding: "20px" }}>
      <input
        type="text"
        placeholder="Search hotels..."
        value={query}
        onChange={handleSearch}
        style={{
          padding: '10px',
          width: '300px',
          fontSize: '16px',
          marginBottom: '20px'
        }}
      />

      <div className="hotel-list">
        {hotels
          .filter(hotel =>
            hotel.toLowerCase().includes(query.toLowerCase())
          )
          .map((hotel, index) => (
            <div className="hotel-card" key={index} style={cardStyle}>
              {hotel}
            </div>
          ))}
      </div>
    </div>
       <ul>
    
  <img src={f1} className='logo' alt="Logo" width="200" />
  <li style={{float:"right"}}><a href="#home"><i class="	fas fa-ellipsis-v"></i>  Menu</a></li>
  <li style={{float:"right"}}><a href="#home">	<i className="fas fa-user"></i>  Login</a></li>
  <li style={{float:"right"}}><a href="#home"><i className="fas fa-globe"></i>  En-$</a></li>
  <li style={{float:"right"}}><a href="#home">	<i className="far fa-heart"></i>  Favoruite</a></li>
    </ul>
<div style={{ backgroundColor: '#f0f2f1 ' }}>
    <Header/>

    <div>
      <br/>
       <img src={h1} alt=""  width={70} className="me-5"/>
       {/* <img src={h2} alt="" /> */}
       <img src={h3} alt="" width={70} className="me-5" />
       <img src={h4} alt="" width={70} className="me-5" />
       <img src={h5} alt="" width={70} className="me-5" />
       <img src={h6} alt="" width={70} className="me-5" />
       <img src={h7} alt="" width={70} className="me-5" />
    </div>

</div>

    <Body/>
    <Footer/>
|
{/* this all are hotelpages code */}
       <ul>
    
  <img src={f1} className='logo' alt="Logo" width="200" />
  <li style={{float:"right"}}><a href="#home"><i class="	fas fa-ellipsis-v"></i>  Menu</a></li>
  <li style={{float:"right"}}><a href="#home">	<i className="fas fa-user"></i>  Login</a></li>
  <li style={{float:"right"}}><a href="#home"><i className="fas fa-globe"></i>  En-$</a></li>
  <li style={{float:"right"}}><a href="#home">	<i className="far fa-heart"></i>  Favoruite</a></li>
    </ul>
<div style={{ backgroundColor: '#f0f2f1 ' }}></div>

     <div className='stext'>
        <h2>Save up to 55% on your next hotel stay</h2>
        <h3 style={{color:"grey"}}>We compare hotel prices from over 100 sites</h3>

      <div>

<div class="container mt-5">
  <div class="d-flex justify-content-between align-items-center search-bar">
    <div class="d-flex align-items-center search-section">
      <i class="bi bi-search icon"></i>
      <div>
        <div class="search-label">Hotel</div>
        <div class="search-value">Where to?<input type='text' style={{border:"none"}} placeholder="🔍 Search here..."/></div>
        
        
      </div>
    </div>

    <div class="d-flex align-items-center search-section">
      <i class="bi bi-calendar icon"></i>
      <div>
        <div class="search-label">Check in</div>
        
        <input type="date" style={{border:"none"}} name="" id="" placeholder='--/--/--' />
      </div>
    </div>

    <div class="d-flex align-items-center search-section">
      <i class="bi bi-calendar icon"></i>
      <div>
        <div class="search-label">Check out</div>
      <input type="date" style={{border:"none"}} name="" id="" placeholder='--/--/--' />
      </div>
    </div>

    <div class="d-flex align-items-center search-section">
      <i class="bi bi-people icon"></i>
      <div>
        <div class="search-label">Guests and rooms</div>
        <div class="search-value">2 Guests, 1 Room</div>
      </div>
    </div>

    <div>
      <button class="btn btn-primary search-btn">Search</button>
    </div>
  </div>
</div>
      </div>
 </div>

{/* 
<div className="wrap">
    <div className="fleft">
      <img src={}/>
    </div>
    <div className="fright"></div>
    
</div> */}

<div>
  <div class="hotel-card">
  <h2>Citadines Sukhumvit 11 Bangkok <span class="stars">★★★★☆</span></h2>

  <div class="images">
    <div class="main-img">
      <img src={p1} alt="Main Pool" />
      <div class="photo-label">+207 Property Photos</div>
    </div>
    <div class="side-imgs">
      <img src={p2} alt="Room" />
      <img src={p3} alt="Kitchen" />
      <div class="guest-photo-label">+100 Guest Photos</div>
    </div>
  </div>

  <div class="info">
    <div class="apartment-type">
      <strong>Entire Serviced Apartment</strong> (323 sq.ft)<br />
      <small>Each Unit:</small>
      <div class="icons">
        <span>🛌 Sleeps 2 guests</span>
        <span>🚿 1 Bathroom</span>
        <span>🍳 Kitchenette</span>
      </div>
    </div>

    <div class="booking-box">
      <h4>Studio Executive</h4>
      <p>Fits 2 Adults</p>
      <ul>
        <li>✓ Book with ₹ 0 Payment</li>
        <li>✘ No meals included</li>
        <li>✓ MakeMyTrip 7 Days Advance Purchase</li>
        <li>✓ Free Cancellation till 24 hrs before check in</li>
      </ul>
      <p class="price">
        <del>₹5,559</del> <strong>₹5,006</strong> + ₹927 taxes & fees
      </p>
      <button>BOOK THIS NOW</button>
      <a href="#" class="more-options">6 More Options</a>
    </div>

    <div class="rating-location">
      <div class="rating">4.4 <span>Excellent</span> (1489 ratings)</div>
      <div class="location">
        📍 <strong>Sukhumvit - Soi 11</strong><br />
        <small>970 m drive to Terminal 21 Mall</small>
      </div>
    </div>
  </div>
</div>

</div>

<div>
  <iframe src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d14843.23974912011!2d70.69307314936394!3d21.554285833673937!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x39580c151cf2b115%3A0x3e11ebe27a46e39d!2sBhesan%2C%20Gujarat%20362020!5e0!3m2!1sen!2sin!4v1753001292541!5m2!1sen!2sin" width="1000" height="450" style={{border:"0", allowfullscreen:"",loading:"lazy",referrerpolicy:"no-referrer-when-downgrade"}}></iframe>
</div>
   
</div>

  );
}
const cardStyle = {
  padding: '10px',
  border: '1px solid #ccc',
  marginBottom: '10px',
  borderRadius: '5px',
  backgroundColor: '#f2f2f2',
};

export default App;
