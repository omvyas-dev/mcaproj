import React from 'react'
import hotel1 from '../components/images/hotel1.webp';
import hotel2 from '../components/images/hotel2.avif';
import hotel3 from '../components/images/hotel3.avif';
import i1 from '../components/images/i1.svg';
import i2 from '../components/images/i2.svg';
import i3 from '../components/images/i3.svg';
import v1 from '../components/images/v1.webp';
import d from '../components/images/download.jpg'
import d1 from '../components/images/download (1).jpg'
import d2 from '../components/images/download (2).jpg'
import d3 from '../components/images/download (3).jpg'
import './Body.css';
import { useNavigate } from 'react-router-dom';
import { Link } from "react-router-dom";

export default function Body() {
   const navigate = useNavigate();
const cities = [  
  {
    name: 'Jaipur',
    image: d,
    hotels: '4,862',
    avgPrice: '₹4,705',
  },
  {
    name: 'Udaipur',
    image: d1,
    hotels: '2,566',
    avgPrice: '₹5,529',
  },
  {
    name: 'Mumbai',
    image: d2,
    hotels: '5,195',
    avgPrice: '₹7,209',
  },
  {
    name: 'Delhi',
    image: d3,
    hotels: '12,423',
    avgPrice: '₹5,464',
  },
];

  return (
    <div>
        <h2>
          <br/>
            Hot hotel deals right now
        </h2>
   

    <div className="container mt-3">
      <div className="row justify-content-center">

        {/* Card 1 */}
        <div className="col-md-3">
          <div className="card" style={{ maxWidth: "300px", margin: "auto" }}>
            <img className="card-img-top" src={hotel1} alt="Hotel 1" style={{ height: "150px", objectFit: "cover" }} />
            <div className="card-body">
              <h5 className="card-title">Hotel persa di goa</h5>
              <p className="card-text">★ ★ ★ ★ ☆ <b>Excellent</b>(1026)	<br/><i className="fas fa-map-marker-alt"></i> calatunge,india</p>
              <div className="border rounded p-3" style={{ maxWidth: '300px', position: 'relative' }}>
      {/* Top badge */}
      <span
        className="badge bg-danger position-absolute"
        style={{ top: '-10px', left: '-10px', fontSize: '0.75rem' }}
      >
        52% lower than other sites
      </span>

      {/* Site name and free cancellation */}
      <div className="d-flex justify-content-between align-items-center mb-2">
        <span>MakeMyTrip</span>
        <span className="text-success fw-bold">
          <i className="fas fa-check-circle me-1"></i> Free cancellation
        </span>
      </div>

      {/* Price */}
      <div>
        <h4 className="fw-bold mb-0">₹2,442</h4>
        <small className="text-muted">per night</small>
      </div>

      {/* Dates */}
      <div className="mt-2 fw-semibold">Aug 21 - Aug 22</div>

     <Link
  to="/subhotel"
  className="btn btn-primary w-100 mt-3 fw-bold"
  style={{ color: "white", textDecoration: "none" }}
>
  Check deal <i className="fas fa-chevron-right ms-2"></i>
</Link>
    </div>
              <p className="card-text"><small className="text-muted">Updated 1 min ago</small></p>
            </div>
          </div>
        </div>

        {/* Card 2 */}
        <div className="col-md-3">
          <div className="card" style={{ maxWidth: "300px", margin: "auto" }}>
            <img className="card-img-top" src={hotel2} alt="Hotel 2" style={{ height: "150px", objectFit: "cover" }} />
            <div className="card-body">
              <h5 className="card-title">kurumba maladives</h5>
              <p className="card-text">★ ★ ★ ☆ ☆ <b>Good</b>(958)	<br/><i className="fas fa-map-marker-alt"></i> kalkata,india</p>
              <div className="border rounded p-3" style={{ maxWidth: '300px', position: 'relative' }}>
      {/* Top badge */}
      <span
        className="badge bg-danger position-absolute"
        style={{ top: '-10px', left: '-10px', fontSize: '0.75rem' }}
      >
        7% lower than other sites
      </span>

      {/* Site name and free cancellation */}
      <div className="d-flex justify-content-between align-items-center mb-2">
        <span>MakeMyTrip</span>
        <span className="text-success fw-bold">
          <i className="fas fa-check-circle me-1"></i> Free cancellation
        </span>
      </div>

      {/* Price */}
      <div>
        <h4 className="fw-bold mb-0">₹2,442</h4>
        <small className="text-muted">per night</small>
      </div>

      {/* Dates */}
      <div className="mt-2 fw-semibold">Aug 21 - Aug 22</div>

      {/* Button */}
      <button className="btn btn-primary w-100 mt-3 fw-bold">
        Check deal <i className="fas fa-chevron-right ms-2"></i>
      </button>
    </div>
              <p className="card-text"><small className="text-muted">Updated 5 mins ago</small></p>
            </div>
          </div>
        </div>

        {/* Card 3 */}
        <div className="col-md-3">
          <div className="card" style={{ maxWidth: "300px", margin: "auto" }}>
            <img className="card-img-top" src={hotel3} alt="Hotel 3" style={{ height: "150px", objectFit: "cover" }} />
            <div className="card-body">
              <h5 className="card-title">novotel kolkata</h5>
                <p className="card-text">★ ★ ☆ ☆ ☆ <b>Good</b>(1154)	<br/><i className="fas fa-map-marker-alt"></i> gujrat,india</p>
              <div className="border rounded p-3" style={{ maxWidth: '300px', position: 'relative' }}>
      {/* Top badge */}
      <span
        className="badge bg-danger position-absolute"
        style={{ top: '-10px', left: '-10px', fontSize: '0.75rem' }}
      >
        30% lower than other sites
      </span>

      {/* Site name and free cancellation */}
      <div className="d-flex justify-content-between align-items-center mb-2">
        <span>MakeMyTrip</span>
        <span className="text-success fw-bold">
          <i className="fas fa-check-circle me-1"></i> Free cancellation
        </span>
      </div>

      {/* Price */}
      <div>
        <h4 className="fw-bold mb-0">₹2,442</h4>
        <small className="text-muted">per night</small>
      </div>

      {/* Dates */}
      <div className="mt-2 fw-semibold">Aug 21 - Aug 22</div>

      {/* Button */}
      <button className="btn btn-primary w-100 mt-3 fw-bold">
        Check deal <i className="fas fa-chevron-right ms-2"></i>
      </button>
    </div>
              <p className="card-text"><small className="text-muted">Updated 10 mins ago</small></p>
            </div>
          </div>
        </div>

      </div>
    </div>


  
<div>
 <section class="features">
    <div class="feature-box">
     <img src={i1} alt="Hotel 1" width={200}/>
      <h3><span class="highlight">Search simply</span></h3>
      <p>Easily search through millions of hotels in seconds.</p>
    </div>

    <div class="feature-box">
     <img src={i2} alt="Hotel 1" width={200}/>
      <h3>Compare confidently</h3>
      <p>Compare hotel prices from over 100 sites at once.</p>
    </div>

    <div class="feature-box">
      <img src={i3} alt="Hotel 1" width={200}/>
      <h3>Save big</h3>
      <p>Discover a great deal to book on our partner sites.</p>
    </div>
  </section>
</div>


   <div>
    <div class="container my-4">
  <div class="row justify-content-center gap-4">

    
    <div class="col-md-5">
      <h5 class="fw-bold mb-3">More popular searches</h5>
      <div class="bg-light p-3 rounded shadow-sm" style={{height: "250px", overflowY: "auto"}}>
        <div class="row">
          <div class="col-6">
            <p class="mb-2">Hotels in Jaipur</p>
            <p class="mb-2">Hotels in Mumbai</p>
            <p class="mb-2">Hotels in Lonavala</p>
            <p class="mb-2">Hotels in Mount Abu</p>
            <p class="mb-2">Hotels in Chennai</p>
            <p class="mb-2">Hotels in Mahabaleshwar</p>
            <p class="mb-2">Hotels in Kolkata</p>
            <p class="mb-2 text-muted">Hotels in Chandigarh</p>
          </div>
          <div class="col-6">
            <p class="mb-2">Hotels in Udaipur</p>
            <p class="mb-2">Hotels in Delhi</p>
            <p class="mb-2">Hotels in Bengaluru</p>
            <p class="mb-2">Hotels in Pune</p>
            <p class="mb-2">Hotels in Puri</p>
            <p class="mb-2">Hotels in Hyderabad</p>
            <p class="mb-2">Hotels in Singapore</p>
            <p class="mb-2 text-muted">Hotels in Varanasi</p>
          </div>
        </div>
      </div>
    </div>

    
    <div class="col-md-5">
      <h5 class="fw-bold mb-3">trivago international sites</h5>
      <div class="bg-light p-3 rounded shadow-sm" style={{ height: '250px', overflowY: 'auto' }}>
        <div class="row">
          <div class="col-6">
            <p class="mb-2">trivago <strong>UAE</strong></p>
            <p class="mb-2">trivago <strong>Österreich</strong></p>
            <p class="mb-2">trivago <strong>België</strong></p>
            <p class="mb-2">trivago <strong>Brasil</strong></p>
            <p class="mb-2">trivago <strong>Schweiz</strong></p>
            <p class="mb-2">trivago <strong>Colombia</strong></p>
            <p class="mb-2">trivago <strong>Deutschland</strong></p>
            <p class="mb-2 text-muted">trivago Ecuador</p>
          </div>
          <div class="col-6">
            <p class="mb-2">trivago <strong>Argentina</strong></p>
            <p class="mb-2">trivago <strong>Australia</strong></p>
            <p class="mb-2">trivago <strong>България</strong></p>
            <p class="mb-2">trivago <strong>Canada</strong></p>
            <p class="mb-2">trivago <strong>Chile</strong></p>
            <p class="mb-2">trivago <strong>Česko</strong></p>
            <p class="mb-2">trivago <strong>Danmark</strong></p>
            <p class="mb-2 text-muted">trivago España</p>
          </div>
        </div>
      </div>
    </div>

  </div>
</div>
   </div>


    <div>
     <div className="container my-5">
      <h3 className="fw-bold mb-3">Popular searches</h3>

      {/* Tabs */}
      <div className="mb-4">
        <span className="fw-bold me-3 border-bottom border-dark pb-1">Cities</span>
        <span className="text-muted">Destinations</span>
      </div>

      {/* Cards Container */}
      <div className="d-flex justify-content-center flex-wrap gap-4">
        {cities.map((city, index) => (
          <div
            key={index}
            className="card shadow-sm"
            style={{
              width: '250px',
              borderRadius: '15px',
              textAlign: 'left',
            }}
          >
            <img
              src={city.image}
              className="card-img-top"
              alt={city.name}
              style={{
                borderTopLeftRadius: '15px',
                borderTopRightRadius: '15px',
                height: '150px',
                objectFit: 'cover',
              }}
            />
            <div className="card-body">
              <h5 className="fw-bold">{city.name}</h5>
              <p className="mb-1">
                <strong>{city.hotels}</strong> Hotels
              </p>
              <p>
                <strong>{city.avgPrice}</strong> Avg.
              </p>
            </div>
          </div>
        ))}
      </div>
    </div>

   </div>
   </div>
  )
}
