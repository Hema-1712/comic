import React, { useEffect , useState} from 'react';
import { FaSearch, FaShoppingBag } from 'react-icons/fa';
import '../assets/style/style.css';
import icon from '../assets/images/logo.png';
import { Link } from 'react-router-dom';
import AOS from 'aos';
import 'aos/dist/aos.css';
import image1 from '../assets/images/m1.jpg';
import image2 from '../assets/images/m2.jpg';
import image3 from '../assets/images/m3.jpg';
import image4 from '../assets/images/m4.jpg';
import image5 from '../assets/images/m5.jpg';
import bimage1 from '../assets/images/b1.jpg';
import bimage2 from '../assets/images/b2.jpg';
import bimage3 from '../assets/images/b3.jpg';
import bimage4 from '../assets/images/b4.jpg';
import bimage5 from '../assets/images/b5.jpg';
import bimage6 from '../assets/images/b6.jpg';
import bimage7 from '../assets/images/b7.jpg';
import bimage8 from '../assets/images/b8.jpg';
import bimage9 from '../assets/images/b9.jpg';
import bimage10 from '../assets/images/b10.jpg';
import bimage11 from '../assets/images/b11.jpg';
import bimage12 from '../assets/images/b12.jpg';


function Comic(){


  const plans = [
    {
      title: "MONTHLY",
      price: "$9.99/MO",
      highlight: "MOST POPULAR",
      button: "START YOUR FREE TRIAL",
      features: [
        "30,000+ comics accessible anytime, anywhere",
        "New comics available as soon as 3 months after they hit shelves",
        "Read on iPhone®, iPad®, Android™ devices and web",
      ],
      bgColor: "text-dark"
    },
    {
      title: "ANNUAL",
      price: "$69/YR",
      highlight: "MOST SAVINGS",
      button: "START YOUR FREE TRIAL",
      features: [
        "Everything you get with Monthly Plan",
        "$50 Savings",
      ],
      bgColor: "text-dark"
    },
    {
      title: "ANNUAL PLUS",
      price: "$99/YR",
      highlight: "LIMITED QUANTITIES",
      button: "START YOUR FREE TRIAL",
      features: [
        "Everything you get with Monthly Plan",
        "Exclusive Membership Kit",
        "Invites and Access to Marvel Events",
        "10% Off Marvel Merchandise + More at DisneyStore.com",
      ],
      bgColor: "text-dark"
    },
  ];

const products = [
    {
      title: "Batman Harley Quinn #1 (One Shot) Facsimile Edition",
      image: bimage1,
      oldPrice: 4.99,
      price: 4.49,
      discount: "10% OFF",
      pickType: "Order online for In-Store Pick"
    },
    {
      title: "Batman Harley Quinn #1 (One Shot) Facsimile Edition",
      image: bimage2,
      price: 5.99,
      pickType: "Order online for In-Store Pick"
    },
    {
      title: "Batman Harley Quinn #1 (One Shot) Facsimile Edition",
      image: bimage3,
      price: 7.99,
      pickType: "Order online for In-Store Pick"
    },
    {
      title: "Bring Into The Bad Guys Red Skull",
      image: bimage4,
      price: 4.99,
      pickType: "Order online for In-Store Pick"
    },
    {
      title: "Bring Into Thr Bad Guys Marvels",
      image: bimage5,
      price: 6.99,
      pickType: "Order online for In-Store Pick"
    },
    
    {
      title: "MercySparx",
      image: bimage6,
      price: 7.99,
      pickType: "Order online for In-Store Pick"
    },,
    {
      title: "Turtles Power Ranges",
      image: bimage7,
      price: 8.99,
      pickType: "Order online for In-Store Pick"
    },
    {
      title: "Supervillian Summer Spectacular",
      image: bimage8,
      price: 5.99,
      pickType: "Order online for In-Store Pick"
    },
    {
      title: "Supervillian  Power Girls",
      image: bimage9,
      price: 7.99,
      pickType: "Order online for In-Store Pick"
    },
    {
      title: "Superman Krypton Edition",
      image: bimage10,
      price: 5.99,
      pickType: "Order online for In-Store Pick"
    },
    {
      title: "Uncle Scoorge",
      image: bimage11,
      price: 7.99,
      pickType: "Order online for In-Store Pick"
    },
    {
      title: "Nova Centurion",
      image: bimage12,
      price: 4.99,
      pickType: "Order online for In-Store Pick"
    },
  ];

  
    return(
         <>
                {/* Navbar */}
                <nav className="navbar navbar-expand-lg px-3" style={{ backgroundColor: 'black' }} data-aos="slide-right">
                  <div className="container-fluid">
                    <Link className="navbar-brand text-white" to="/">COMIC VAULT</Link>
                    <Link to="/">
                                            <img src={icon} alt="bdrop" className='img-fluid' loading='eager' style={{width:'50px',height:'50px', borderRadius:'10px'}}/>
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
              <div id="manualCarousel" className="carousel slide mt-4" data-bs-ride="carousel" data-aos="slide-up" >
                        <div className="carousel-inner">
                          <div className="carousel-item active">
                            <img src={image1} className="img-fluid" alt="Slide 1" />
                          </div>
                          <div className="carousel-item">
                            <img src={image2} className="img-fluid" alt="Slide 2" />
                          </div>
                          <div className="carousel-item">
                            <img src={image3} className="img-fluid" alt="Slide 3" />
                          </div>
                          <div className="carousel-item">
                            <img src={image4} className="img-fluid" alt="Slide 4" />
                          </div>
                           <div className="carousel-item">
                            <img src={image5} className="img-fluid" alt="Slide 5" />
                          </div>
                          
                        </div>
                
                        <button className="carousel-control-prev" type="button" data-bs-target="#manualCarousel" data-bs-slide="prev">
                          <span className="carousel-control-prev-icon"></span>
                        </button>
                        <button className="carousel-control-next" type="button" data-bs-target="#manualCarousel" data-bs-slide="next">
                          <span className="carousel-control-next-icon"></span>
                        </button>
                
                        <div className="carousel-indicators">
                          <button type="button" data-bs-target="#manualCarousel" data-bs-slide-to="0" className="active"></button>
                          <button type="button" data-bs-target="#manualCarousel" data-bs-slide-to="1"></button>
                          <button type="button" data-bs-target="#manualCarousel" data-bs-slide-to="2"></button>
                                      <button type="button" data-bs-target="#manualCarousel" data-bs-slide-to="3"></button>
                                      <button type="button" data-bs-target="#manualCarousel" data-bs-slide-to="4"></button>
              
                        </div>
                      </div>
              
      
  

    <div className="container py-4">
      <div className="row g-4">
        {products.map((product, idx) => (
          <div className="col-12 col-sm-6 col-md-4 col-lg-3" key={idx}>
            <div className="card h-100 shadow-sm">
              <img
                src={product.image}
                className="img-fluid"
                alt={product.title}
              />
              <div className="card-body">
                <h6 className="card-title text-dark">{product.title}</h6>
                <div className="mb-2">
                  {product.oldPrice && (
                    <span className="text-muted text-decoration-line-through me-2">
                      ${product.oldPrice.toFixed(2)}
                    </span>
                  )}
                  <span className="fw-bold">${product.price.toFixed(2)}</span>
                  {product.discount && (
                    <span className="badge bg-light text-danger border ms-2">
                      {product.discount}
                    </span>
                  )}
                </div>
                <button className="btn btn-primary mb-2 fw-bold">
                  ADD TO CART
                </button><br/>
                <small className="text-muted">
                  <span className="text-danger fw-bold">🛒 {product.pickType.split(" ")[0]} </span>
                  {product.pickType.replace("Order online", "")}
                </small>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  

 <section className="py-5 bg-light text-white">
      <div className="container">
        <h2 className="text-center mb-5 fw-bold text-uppercase">Choose Your Plan</h2>
        <div className="row g-4">
          {plans.map((plan, index) => (
            <div className="col-md-4" key={index}>
              <div className="card h-100 shadow-lg border-primary">
                <div className={`${plan.bgColor} text-center py-2 fw-bold`}>
                  {plan.highlight}
                </div>
                <div className="card-body text-center">
                  <h3 className="card-title fw-bold">{plan.title}</h3>
                  <p className="fs-4 fw-bold">{plan.price}</p>
                  <button className="btn btn-danger fw-bold mb-3">{plan.button}</button>
                  <ul className="list-unstyled text-start">
                    {plan.features.map((feature, idx) => (
                      <li key={idx} className="mb-2">
                        <span className="text-success fw-bold">✔</span> {feature}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>

    

              {/* Footer */}
                      <footer>
                        <div className="footer-content p-4 d-flex justify-content-around flex-wrap"data-aos="flip-right">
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
                       <div className="footer-bottom"data-aos="flip-right">
                                     <div className="icons"data-aos="flip-right">
                                      <i className="bi bi-facebook"></i>
                                      <i className="bi bi-linkedin"></i>
                                      <i className="bi bi-pinterest"></i>
                                      <i className="bi bi-whatsapp"></i>
                                      <i className="bi bi-instagram"></i>
                                    </div>
                                       <p>COMIC VAULT&copy; 2025 All rights reserved.</p>
                                       </div>
                      </footer>
                    </>
                  );
                }
                
                export default Comic;
                
       