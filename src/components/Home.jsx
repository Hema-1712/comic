import React, { useEffect } from 'react';
import { FaSearch, FaShoppingBag } from 'react-icons/fa';
import '../assets/style/style.css';
import icon from '../assets/images/logo.png';
import { Link } from 'react-router-dom';
import AOS from 'aos';
import aimage1 from '../assets/images/i1.avif';
import aimage2 from '../assets/images/i2.jpg';
import aimage3 from '../assets/images/i3.jpg';
import aimage4 from '../assets/images/c1.jpg';
import aimage5 from '../assets/images/c2.jpg';

import {
  FaShippingFast,
  FaPercentage,
  FaRupeeSign,
  FaGift,
  FaHeadset,
  FaStar,
  FaHandshake,
  FaCertificate
} from "react-icons/fa";

import 'aos/dist/aos.css';

function Home() {
  useEffect(() => {
    AOS.init({ duration: 1000 });
  }, []);

  // Moved features array here so it can be used in JSX
  const features = [
    { icon: <FaShippingFast size={40} />, title: "Safe & Secure", text: "Shipping" },
    { icon: <FaPercentage size={40} />, title: "Free Delivery on", text: "orders above 999" },
    { icon: <FaRupeeSign size={40} />, title: "Buy Now Pay", text: "Later Options" },
    { icon: <FaGift size={40} />, title: "Free Gift Wrapping", text: "(select at checkout)" },
    { icon: <FaHeadset size={40} />, title: "Fast Customer", text: "Support" },
    { icon: <FaStar size={40} />, title: "All Mint", text: "Conditions" },
    { icon: <FaHandshake size={40} />, title: "Trusted by over", text: "10k customers" },
    { icon: <FaCertificate size={40} />, title: "Guaranteed Certified &", text: "Premium Products" }
  ];
const testimonials = [
    {
      name: "Alex Carter",
      role: "Comic Collector",
      text: "Comic Vault is my go-to place for rare finds. The collection is massive, and the quality is always top-notch!",
    },
    {
      name: "Samantha Lee",
      role: "Graphic Novel Enthusiast",
      text: "I love how easy it is to explore different genres here. The recommendations always match my taste.",
    },
    {
      name: "Marcus Stone",
      role: "Marvel Fan",
      text: "Finally, a place that truly understands comic fans. Great service and awesome community!",
    }
  ];
  return (
    <>
      {/* Navbar */}
      <nav className="navbar navbar-expand-lg px-3" style={{ backgroundColor: 'black' }} data-aos="slide-right">
        <div className="container-fluid">
          <Link className="navbar-brand text-white" to="/">COMIC VAULT</Link>
          <Link to="/">
            <img src={icon} alt="bdrop" className='img-fluid' loading='eager' style={{ width: '50px', height: '50px', borderRadius: '10px' }} />
          </Link>
          <button className="navbar-toggler bg-white" type="button" data-bs-toggle="collapse" data-bs-target="#mainNavbar">
            <span className="navbar-toggler-icon"></span>
          </button>

          <div className="collapse navbar-collapse justify-content-end" id="mainNavbar">
            <ul className="navbar-nav">
              <li className="nav-item mx-2"><Link to="/" className="nav-link text-white">HOME</Link></li>
              <li className="nav-item mx-2"><Link to="/comic" className="nav-link text-white">COMIC HUB</Link></li>
              <li className="nav-item mx-2"><Link to="/abo" className="nav-link text-white">ABOUT US</Link></li>
              <li className="nav-item mx-2"><Link to="/contact" className="nav-link text-white">GET IN TOUCH</Link></li>
              <li className="nav-item mx-2"><Link to="/track" className="nav-link text-white">TRACK AN ORDER</Link></li>
              <li className="nav-item mx-2"><Link to="/sign" className="nav-link text-white">REGISTER / LOGIN</Link></li>
            </ul>
            <div className="d-flex gap-3 align-items-center justify-content-center">
              <FaSearch style={{ cursor: 'pointer' }} />
              <FaShoppingBag style={{ cursor: 'pointer' }} />
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section
        className="text-white text-center d-flex align-items-center"data-aos="flip-up"
        style={{
          background: "linear-gradient(to right, #ff4b2b, #ff416c)",
          height: "80vh",
        }}
      >
        <div className="container"data-aos="slide-up">
          <h1 className="fw-bold display-3"data-aos="slide-up">Welcome to Comic Vault</h1>
          <p className="lead"data-aos="slide-up">
            Your ultimate hub for classic, modern & rare comic treasures.
          </p>
          <Link to="/Comic" className="btn btn-light btn-lg mt-3">
            Explore Comics
          </Link>
        </div>
      </section>

      {/* Featured Comics */}
      <section className="py-5"data-aos="slide-up">
        <div className="container"data-aos="slide-up">
          <h2 className="text-center mb-4 fw-bold"data-aos="slide-up">Featured Comics</h2>
          <div className="row g-4"data-aos="slide-up">
            {[
              { title: "Spider-Man", img: aimage1 },
              { title: "Batman", img: aimage2 },
              { title: "Avengers", img: aimage3 },
            ].map((comic, index) => (
              <div key={index} className="col-md-4">
                <div className="card shadow-sm h-100 border-0">
                  <img
                    src={comic.img}
                    className="card-img-top"
                    alt={comic.title}
                  />
                  <div className="card-body text-center"data-aos="slide-up">
                    <h5 className="card-title"data-aos="slide-up">{comic.title}</h5>
                      <button className="btn btn-info">Shop Now</button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
<section className="py-5"data-aos="slide-up">
        <div className="container text-center"data-aos="slide-up">
          <h2 className="fw-bold mb-4"data-aos="slide-up">About Us</h2>
          <p className="text-dark"data-aos="slide-up">
            At Comic Vault, we believe in celebrating the world of heroes, villains, and epic adventures.
            With a handpicked selection of comics, collectibles, and merchandise, we bring your favorite stories to life.<br/>
                      <Link to="/abo" className="btn btn-danger btn-lg mt-3">Shop Now</Link>

          </p>
        </div>
      </section>
      {/* Why Choose Us */}
      <div className="container"data-aos="slide-down" style={{ backgroundColor: "white", padding: "50px 0" }}>
        <div className="row g-4 text-center"data-aos="slide-down">
          {features.map((item, index) => (
            <div className="col-md-3" key={index}>
              <div className="mb-3" style={{ color: "red" }}>
                {item.icon}
              </div>
              <h6 style={{ fontWeight: "bold" }}data-aos="slide-down">{item.title}</h6>
              <p style={{ margin: 0 }}>{item.text}</p>
            </div>
          ))}
        </div>
      </div>

  <div className="container mt-5"data-aos="slide-down">
    <h4>
      TOP CARDS
    </h4>
<img src={aimage4} alt="image" className='img-fluid'/>
<h4>
SHOP FOR KIDS
</h4>
<img src={aimage5} alt="image" className='img-fluid'/>

  </div>

    <section className="py-5 bg-light"data-aos="slide-down">
      <div className="container">
        <h2 className="text-center mb-4">What Our Readers Say</h2>
        <div className="row">
          {testimonials.map((t, index) => (
            <div key={index} className="col-md-4 mb-4">
              <div className="card h-100 shadow-sm border-0">
                <div className="card-body text-center">
                 
                  <h5 className="card-title">{t.name}</h5>
                  <p className="text-muted small">{t.role}</p>
                  <p className="card-text">"{t.text}"</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  


       <section className="bg-light text-dark py-5 text-center"data-aos="zoom-in">
        <div className="container"data-aos="zoom-in">
          <h2 className="fw-bold"data-aos="zoom-in">Join the Comic Vault Community</h2>
          <p className="lead"data-aos="zoom-in">Explore our collections and bring your favorite characters home.</p>
                                <Link to="/comic" className="btn btn-primary btn-lg mt-3">Shop Now</Link>

        </div>
      </section>
      {/* Footer */}
      <footer>
        <div className="footer-content p-4 d-flex justify-content-around flex-wrap" data-aos="flip-right">
          <div className="footer-links">
            <h3>COMIC VAULT</h3>
            <ul>
              <li><Link to="/">Home</Link></li>
              <li><Link to="/comic">Store</Link></li>
              <li><Link to="/about">About us</Link></li>
              <li><Link to="/contact">Find A Store</Link></li>
              <li><a href="#">Store Locator</a></li>
            </ul>
          </div>

          <div className="footer-links">
            <h3>SUPPORT</h3>
            <ul>
              <li><a href="#">Refund Policy</a></li>
              <li><a href="#">Shipping Policy</a></li>
              <li><a href="#">Track By Order</a></li>
              <li><a href="#">Privacy Policy</a></li>
              <li><a href="#">Terms & Conditions</a></li>
            </ul>
          </div>

          <div className="footer-links">
            <h3>DEVELOPERS</h3>
            <ul>
              <li><a href="#">Support</a></li>
              <li><a href="#">Press</a></li>
              <li><a href="#">Legal</a></li>
              <li><a href="#">FAQs</a></li>
              <li><a href="#">Careers</a></li>
            </ul>
          </div>

          <div className="footer-links">
            <h4 className="text-white mb-3">Subscribe to Newsletter</h4>
            <p className="mb-3">Get latest offers & trends in your inbox.</p>
            <form className="d-flex flex-column flex-sm-row gap-2">
              <input type="email" className="form-control" placeholder="Enter your email" required />
              <button className="btn btn-danger">Subscribe</button>
            </form>
          </div>
        </div>
        <div className="footer-bottom" data-aos="flip-right">
          <div className="icons" data-aos="flip-right">
            <i className="bi bi-facebook"></i>
            <i className="bi bi-linkedin"></i>
            <i className="bi bi-pinterest"></i>
            <i className="bi bi-whatsapp"></i>
            <i className="bi bi-instagram"></i>
          </div>
          <p>COMIC VAULT &copy; 2025 All rights reserved.</p>
        </div>
      </footer>
    </>
  );
}

export default Home;
