import React, { useEffect , useState} from 'react';
import { FaSearch, FaShoppingBag } from 'react-icons/fa';
import '../assets/style/style.css';
import icon from '../assets/images/logo.png';
import { Link } from 'react-router-dom';
import AOS from 'aos';
import 'aos/dist/aos.css';
function Contact(){
    useEffect(() => {
    AOS.init({
      duration: 1000, // animation duration
      once: true,     // animation only once
    });
  }, []);
 const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    alert("Message submitted! We'll get back to you soon.");
    // Optional: Send to backend or email API
    setFormData({
      name: "",
      email: "",
      subject: "",
      message: "",
    });
  };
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

               <div className="container  my-5"data-aos="flip-right">
  <h2 className="text-dark mb-4"data-aos="flip-right">Get in Touch</h2>
  <div className="row"data-aos="flip-right">
    <div className="col-md-4"data-aos="flip-right">
      <h5 className="mb-3">📍 Address</h5>
      <p>COMICS VAULT<br />
         123 Mind Bender Street,<br />
         Brain City, BL 456789, India</p>

      <h5 className="mt-4 mb-3">📞 Phone</h5>
      <p>+91 98765 43210</p>

      <h5 className="mt-4 mb-3">📧 Email</h5>
      <p>support@comics.com</p>

      <h5 className="mt-4 mb-3">⏰ Working Hours</h5>
      <p>Mon - Sat: 10:00 AM – 7:00 PM<br />
         Sunday: Closed</p>
          <div className="text-center text-white mt-4">
          <a
            href="https://wa.me/919876543210"
            className="btn btn-success"
            target="_blank"
            rel="noopener noreferrer"
          >
            💬 Chat on WhatsApp
          </a>
        </div>
          <h5 className="text-center text-white mb-3">Find Us on Map</h5>
        <div className="ratio ratio-16x9"data-aos="flip-right">
          <iframe
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3770.727709709673!2d72.87765591490023!3d19.07609098709332!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3be7b92bb3f799bd%3A0x5f1224d4c34fcfe!2sMumbai!5e0!3m2!1sen!2sin!4v1663259748905"
            width="600"
            height="450"
            style={{ border: 0 }}
            allowFullScreen=""
            loading="eager"
            title="Salon Location"
          ></iframe>
        </div>
    </div>

    <div className="col-md-8"data-aos="flip-right">
      {/* Include your contact form here */}
       <div className="container text-light my-5"data-aos="flip-right">
      <h2 className="text-center text-dark mb-4"data-aos="flip-right">Contact Us</h2>
      <form onSubmit={handleSubmit}  className="bg-info shadow p-4 rounded mx-auto"
        style={{ maxWidth: "600px", border:"10px, white, solid" }}data-aos="flip-right">
        <div className="mb-3"data-aos="flip-right">
          <label htmlFor="name" className="form-label"data-aos="flip-right">Name</label>
          <input type="text" className="form-control" id="name" name="name"
            value={formData.name} onChange={handleChange} required />
        </div>

        <div className="mb-3"data-aos="flip-right">
          <label htmlFor="email" className="form-label"data-aos="flip-right">Email</label>
          <input type="email" className="form-control" id="email" name="email"
            value={formData.email} onChange={handleChange} required />
        </div>

        <div className="mb-3"data-aos="flip-right">
          <label htmlFor="subject" className="form-label"data-aos="flip-right">Subject</label>
          <input type="text" className="form-control" id="subject" name="subject"
            value={formData.subject} onChange={handleChange} required />
        </div>

        <div className="mb-3"data-aos="flip-right">
          <label htmlFor="message" className="form-label"data-aos="flip-right">Message</label>
          <textarea className="form-control" id="message" rows="5" name="message"
            value={formData.message} onChange={handleChange} required />
        </div>

        <button type="submit" className="btn btn-primary"data-aos="flip-right">Send Message</button>
      </form>
    </div>
    </div>
  </div>
</div>

  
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
                
                export default Contact;
                
       