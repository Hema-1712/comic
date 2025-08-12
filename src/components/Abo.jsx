import React, { useEffect } from 'react';
import { FaSearch, FaShoppingBag, FaBookOpen, FaGem, FaLaptop, FaUsers, FaPlusCircle } from 'react-icons/fa';
import '../assets/style/style.css';
import icon from '../assets/images/logo.png';
import aimage from '../assets/images/ab.avif'; // <-- You need to actually import your image
import { Link } from 'react-router-dom';
import AOS from 'aos';
import 'aos/dist/aos.css';

function Abo() {
  const features = [
    {
      icon: <FaBookOpen className="text-red-500 text-3xl" />,
      title: "A Universe of Stories",
      desc: "From golden-age heroes to indie masterpieces, our vault spans decades and genres.",
    },
    {
      icon: <FaGem className="text-yellow-500 text-3xl" />,
      title: "Collector’s Paradise",
      desc: "High-quality scans, rare editions, and exclusive releases you won’t see anywhere else.",
    },
    {
      icon: <FaLaptop className="text-blue-500 text-3xl" />,
      title: "Seamless Reading",
      desc: "No blurry pages or clunky navigation — just crisp panels and smooth scrolling.",
    },
    {
      icon: <FaUsers className="text-green-500 text-3xl" />,
      title: "Community for Fans",
      desc: "Join discussions, share reviews, and connect with readers who love comics as much as you do.",
    },
    {
      icon: <FaPlusCircle className="text-purple-500 text-3xl" />,
      title: "Always Growing",
      desc: "We’re constantly adding fresh titles, so your next adventure is just a click away.",
    },
  ];

  useEffect(() => {
    AOS.init({ duration: 800, once: true });
  }, []);

  return (
    <>
      {/* Navbar */}
      <nav className="navbar navbar-expand-lg px-3" style={{ backgroundColor: 'black' }} data-aos="slide-right">
        <div className="container-fluid">
          <Link className="navbar-brand text-white" to="/">COMIC VAULT</Link>
          <Link to="/">
            <img src={icon} alt="logo" className='img-fluid' loading='eager' style={{ width: '50px', height: '50px', borderRadius: '10px' }} />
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

      {/* About Section */}
      <div className="container mt-5" data-aos="slide-left">
        <div className="row justify-content-center"data-aos="slide-left">
          <div className="col-md-5"data-aos="slide-left">
            <img src={aimage} alt="about us" className='img-fluid' style={{borderRadius:'12px'}} />
          </div>
          <div className="col-md-5"data-aos="slide-left">
            <h4 data-aos="slide-left">ABOUT US</h4>
            <h6>
              At <strong>COMIC Vault</strong>, we believe every comic is more than ink on paper — 
              it’s a portal into another world. From superheroes saving cities to 
              indie creators telling deeply personal stories, comics have the power 
              to inspire, entertain, and connect people across generations.<br/>
              To preserve, celebrate, and share the magic of comics with readers everywhere — 
              whether you’re discovering your first graphic novel or hunting down a rare collector’s edition.
            </h6>
          </div>
        </div>
      </div>

      {/* Features */}
      <div className="bg-gradient-to-b from-white to-yellow-50 py-12"data-aos="slide-left">
        <div className="container mx-auto px-6 lg:px-20" data-aos="slide-left">
          <h2 className="text-4xl font-extrabold text-gray-900 mb-10 text-center" data-aos="slide-left">
            Why <span className="text-red-600" data-aos="slide-left">Choose Us</span>
          </h2>
          <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3" data-aos="slide-left">
            {features.map((item, index) => (
              <div
                key={index}
                className="bg-white p-6 rounded-2xl shadow-lg border-4 border-black hover:scale-105 transform transition duration-300"
              >
                <div className="mb-4">{item.icon}</div>
                <h3 className="text-xl font-bold text-gray-900 mb-2">{item.title}</h3>
                <p className="text-gray-700">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
  <section className="py-5 bg-light" data-aos="flip-up">
      <div className="container"data-aos="flip-up">
        <div className="row justify-content-center text-center mb-4"data-aos="flip-up">
          <div className="col-lg-8"data-aos="flip-up">
            <h2 className="fw-bold"data-aos="flip-up">Our Mission & Vision</h2>
            <p className="text-dark"data-aos="flip-up">
              At <strong>Comic Vault</strong>, we believe in the power of stories — 
              stories that inspire, entertain, and ignite the imagination.
            </p>
          </div>
        </div>

        <div className="row g-4"data-aos="flip-up">
          {/* Mission */}
          <div className="col-md-6"data-aos="flip-up">
            <div className="card h-100 shadow-sm border-0"data-aos="flip-up">
              <div className="card-body"data-aos="flip-up">
                <h4 className="card-title text-primary fw-bold"data-aos="flip-up">Our Mission</h4>
                <p className="card-text"data-aos="flip-up">
                  To keep the magic of comic books alive — preserving 
                  legendary tales, celebrating modern heroes, and connecting 
                  fans across the globe. Comics aren’t just paper and ink; 
                  they’re portals to adventure.
                </p>
              </div>
            </div>
          </div>

          {/* Vision */}
          <div className="col-md-6"data-aos="flip-up">
            <div className="card h-100 shadow-sm border-0"data-aos="flip-up">
              <div className="card-body"data-aos="flip-up">
                <h4 className="card-title text-success fw-bold"data-aos="flip-up">Our Vision</h4>
                <p className="card-text"data-aos="flip-up">
                  To become the ultimate hub for comic lovers worldwide — 
                  where collectors, readers, and dreamers unite to celebrate 
                  the art of storytelling through colorful panels and unforgettable characters.
                </p>
              </div>
            </div>
          </div>
        </div>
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
              <li><Link to="/abo">About us</Link></li>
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

export default Abo;
