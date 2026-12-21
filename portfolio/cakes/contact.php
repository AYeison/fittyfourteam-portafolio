<!DOCTYPE html>
<html lang="en">

<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <link href="https://fonts.googleapis.com/css2?family=Pattaya&display=swap" rel="stylesheet">
  <link rel="stylesheet" href="./assets/vendor/bootstrap/css/bootstrap.min.css">
  <link rel="stylesheet" href="./assets/vendor/fontawesome/all.min.css">
  <link rel="stylesheet" href="./assets/vendor/magnific-popup/magnific-popup.css">
  <link rel="stylesheet" href="./assets/vendor/pretty-photo/prettyPhoto.css">
  <link rel="stylesheet" href="./assets/vendor/aos/aos.css">
  <link rel="stylesheet" href="./assets/vendor/ekko-lightbox/ekko-lightbox.css">
  <link rel="stylesheet" href="./assets/css/style.css">
  <link rel="icon" type="image/png" href="./assets/images/favicon.png" />

  <title>Daisy's Amazing Cakes</title>
  <meta description=""
    content="Do you want to contact me? In this section you can do it, write me in my contact section.">
</head>

<body>


<header class="fixed-top page-header">
    <div class="top-bar">
      <div class="container">
        <div class="row">
          <div class="col-sm-6 col-12">
            <div class="top-number ml-3">
              <a style="text-decoration: none;" href="tel:+16196303990"><i class="fa fa-phone-square"></i> (619) 630-3990</a>
            </div>
          </div>
          <div class="col-sm-6 col-12">
            <div class="socialtop">
              <a href="https://www.facebook.com/daisysamazingcakes" target="_blank"><i class="fab fa-facebook-f" target="_blank"></i></a>
              <a href="https://www.instagram.com/daisys_amazing_cakes" target="_blank"><i class="fab fa-instagram"></i></a>
              <a href="https://www.yelp.com/biz/daisys-amazing-cakes-san-diego-10" target="_blank"><i class="fab fa-yelp"></i></a>
            </div>
          </div>
        </div>
      </div>
    </div>
    <nav class="navbar navbar-expand-lg navbar-light">
      <a class=" navbar-brand" href="/">
        <img class="img-fluid" src="./assets/images/logo.png" alt="Logo Brand Daisy's Amazing Cakes">
      </a>
      <button class="navbar-toggler" type="button" data-toggle="collapse" data-target="#navbarNav"
        aria-controls="navbarNav" aria-expanded="false" aria-label="Toggle navigation">
        <i class="fa fa-bars"></i>
      </button>
      <div class="collapse navbar-collapse nav-links justify-content-end" id="navbarNav">
        <ul class="navbar-nav text-center main-nav">
          <li class="nav-item"><a href="services" class="nav-link">Services</a></li>
          <li class="nav-item"><a href="about" class="nav-link">About</a></li>
          <li class="nav-item"><a href="portafolio" class="nav-link">Portafolio</a></li>
          <li class="nav-item"><a href="contact" class="nav-link">Contact us</a></li>
      </ul>
      </div>
    </nav>

  </header><!-- END Header -->

  <div class="image-banner">
    <div class="container">
      <div class="row">
        <div class="col-md-12">
          <h2 class="lg-text">Contact</h2>
        </div>
      </div>
    </div>
  </div>
  <!-- Contact section -->
  <section class="contact_us section-bg" style="padding:0 0 55px;">
  <div class="section-title" style="background:#fff;margin-bottom:50px; padding:30px 0;">
        <h2 data-aos="fade-in">Drop Your Message</h2>
        <p data-aos="fade-in">I would love to be able to help you with the cake you want to make, be it for a birthday
          party or whatever event you have planned. In this section you can make me a free consultation.
        </p>
      </div>
    <div class="container.fluid">
     
    </div>
    <div class="container">
      <div class="row align-items-center no-gutters">
        <div class="col-md-6">
          <div class="img-contact">
            <img src="./assets/images/bg_contact.jpg" class="img-fluid" alt="">
            <div class="overlay"></div>
          </div>
          <div class="info-contact">
            <div class="our-box">
              <span>Our Address</span>
              <p><a href="https://goo.gl/maps/rGmTqP7NGfvSvbEh7" target="_blank"><i class="fas fa-home mr-1"></i> 4436 Altadena Ave. San Diego CA 92115</p></a>

            </div>
            <div class="our-box">
              <span>Email Us</span>
              <p><a href="mailto:info@example.com"><i class="fas fa-envelope mr-3"></i> info@example.com</a></p>

            </div>
            <div class="our-box">
              <span>Call Us</span>
              <p><a href="tel:+1619630-3990"><i class="fas fa-phone mr-3"></i> (619) 630-3990</a></p>
            </div>


          </div>
        </div>
        <div class="col-md-6">
          <div class="contact-form">


            <form name="sentMessage" role="form" action="mail" method="POST" id="contact">
          
              <div class="control-group mt-2">
                <input type="text" class="form-control" id="name" placeholder="Name" required="required">
              </div>
          
              <div class="control-group mt-2">
                <input type="email" class="form-control" id="email" placeholder="Email" required="required">
              </div>
              <div class="control-group mt-2">
                <input type="tel" class="form-control" id="subject" placeholder="Phone" required="required">
              </div>
              <style>
                .custom-select{
                  border-bottom: 1px solid var(--color-one);
                  border-top: 0;
                  border-left: 0;
                  border-right: 0;
                  color: #495057;
                  font-size: 1rem;
              }
              @media (max-width: 480px){
.contact_us .contact-form .custom-select {
    font-size: .875rem;
    line-height: 1.5;
    color: #495057;
}
              }
              </style>
              <div class="control-group mt-4">
                <select class="custom-select p-0" name="serviceName" required>
                  <option value="" disabled selected>Select a Service</option>
                  <option value="Wedding Cake">Wedding Cake</option>
                  <option value="Cakes for Quinceanera & Adult">Cakes for Quinceanera & Adult</option>
                  <option value="Boys and Girls Cakes">Boys and Girls Cakes</option>
                  <option value="Table Decoration y Cupcakes">Table Decoration & Cupcakes</option>
                  <option value="Other Motives">Other Motives</option>
                </select>
              </div>
              <div class="control-group mt-2">
                <textarea name="message" class="form-control" id="message" placeholder="Message"
                  required="required"></textarea>
              </div>
              <div>
                <button class="button primary-button mt-4" name="submit" type="submit" id="sendMessageButton">Send
                  Message</button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </div>
  </section>
  <div class="map-box">
    <div class="container-fluid">
    <iframe width="100%" height="350" frameborder="0" scrolling="no" marginheight="0" marginwidth="0" src="https://maps.google.com/maps?width=100%25&amp;height=600&amp;hl=es&amp;q=4436%20Altadena%20Ave.%20San%20Diego%20CA%2092115+(Daisy's%20Amazing%20Cakes)&amp;t=&amp;z=14&amp;ie=UTF8&amp;iwloc=B&amp;output=embed"></iframe>
    </div>


  <!-- Footer -->
  <footer class="page-footer font-small" style="background: #1d2434;">

    <div style="background-color: #D83EAD;">
      <div class="container">

        <!-- Grid row-->
        <div class="row py-4 d-flex align-items-center">

          <!-- Grid column -->
          <div class="col-md-6 col-lg-5 text-center text-md-left mb-4 mb-md-0">
            <h6 class="mb-0">Get Connected With Us On Social Media.</h6>
          </div>
          <!-- Grid column -->

          <!-- Grid column -->
          <div class="col-md-6 col-lg-7 text-center text-md-right">

         
            <a href="https://www.facebook.com/daisysamazingcakes" class="fb-ic" target="_blank"><i class="fab fa-facebook-f white-text mr-4"> </i></a>
            <a href="https://www.yelp.com/biz/daisys-amazing-cakes-san-diego-10" class="li-ic mr-4" target="_blank">
              <i class="fab fa-yelp"></i>
            </a>
            <a href="https://instagram.com/daisys_amazing_cakes?igshid=f242gtka6ver" class="ins-ic" target="_blank">
              <i class="fab fa-instagram white-text"> </i>
            </a>

          </div>
          <!-- Grid column -->

        </div>
        <!-- Grid row-->

      </div>
    </div>

    <!-- Footer Links -->
    <div class="container text-center text-md-left mt-5">

      <!-- Grid row -->
      <div class="row mt-3">

        <!-- Grid column -->
        <div class="col-md-4 col-lg-4 col-xl-3 mx-auto mb-4">

          <!-- Content -->
          <h6 class=" font-weight-bold">Daisy's Amazing Cakes</h6>
          <hr class="deep-purple accent-2 mg-top mb-4 mt-0 d-inline-block mx-auto" style="width: 60px;">
          <p>At Daisy's Amazing Cakes we love doing quality work. If you are looking for a quality service you are in the right place.</p>

        </div>

        <!-- Grid column -->
        <div class="col-md-4 col-lg-2 col-xl-2 mx-auto mb-4">

          <!-- Links -->
          <h6 class=" font-weight-bold">Menu</h6>
          <hr class="deep-purple accent-2  mt-0 d-inline-block mx-auto" style="width: 40px;">
          <ul class="navbar-nav">
            <li>
              <a href="services">Services</a>
            </li>
            <li>
              <a href="about">About</a>
            </li>
            <li>
              <a href="portafolio">Portafolio</a>
            </li>
            <li>
              <a href="contact">Contact</a>
            </li>
          </ul>
          

        </div>
        <!-- Grid column -->

        <!-- Grid column -->
        <div class="col-md-4 col-lg-3 col-xl-3 mx-auto mb-md-0 mb-4">

          <!-- Links -->
          <h6 class=" font-weight-bold">Contact</h6>
          <hr class="deep-purple accent-2 mb-4 mt-0 d-inline-block mx-auto" style="width: 60px;">
          <p><a href="https://goo.gl/maps/rGmTqP7NGfvSvbEh7" target="_blank"><i class="fas fa-home mr-1"></i> 4436 Altadena Ave. San Diego CA 92115</a></p>
            <p><a href="mailto:info@example.com"><i class="fas fa-envelope mr-3"></i> info@example.com</a>
          </p>
          <p>
            <a href="tel:+16196303990 "><i class="fas fa-phone mr-3"></i> (619) 630-3990 </a>
          </p>
          

        </div>
        <!-- Grid column -->

      </div>
      <!-- Grid row -->

    </div>
    <!-- Footer Links -->

    <!-- Copyright -->
    <div class="container">
      <div class="row">
        <div class="col-md-12 mt-2 text-center text-white">
            <div class="copyright">
                &copy; Copyright <strong><span style="color: #D83EAD;">Daisy's Amazing Cakes</span></strong>. All Rights Reserved
            </div>
            <div class="credits my-2">
                This Website Was Designed And Developed by <a
                    href="https://josesilvera.com/" target="_blank"> <br>Josesilvera.com</a>
            </div>
            <div class="img_by text-center">
               <a href="https://josesilvera.com/" target="_blank">
               <img class="img-fluid" src="./assets/images/Logo-JS-White-Wshadow.png"
                    alt="Logo Silvera Enterprise" style="width: 10rem;">
               </a>
            </div>
        </div>
    </div>
    </div>
    
    <!-- Copyright -->

  </footer>
  <!-- Footer -->


    <script src="./assets/vendor/jquery/jquery-3.5.1.slim.min.js"></script>
    <script src="./assets/vendor/bootstrap/js/bootstrap.min.js"></script>
    <script src="./assets/vendor/owlcarousel/owl.carousel.min.js"></script>
    <script src="./assets/vendor/magnific-popup/jquery.magnific-popup.min.js"></script>
    <script src="./assets/vendor/pretty-photo/jquery.prettyPhoto.js"></script>
    <script src="https://cdnjs.cloudflare.com/ajax/libs/ekko-lightbox/5.3.0/ekko-lightbox.min.js"></script>
    <script src="https://cdn.jsdelivr.net/gh/cferdinandi/smooth-scroll@15.0.0/dist/smooth-scroll.polyfills.min.js">
    </script>
    <script src="./assets/vendor/aos/aos.js"></script>
    <script src="./assets/js/main.js"></script>

</body>

</html>