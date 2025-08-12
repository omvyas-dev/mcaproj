 import React from 'react'
 import './header.css';

//  import React { useState } from 'react';

 export default function Header() {
 
   return (

    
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
      <br /><br />  
     </div>
   )
 }
 