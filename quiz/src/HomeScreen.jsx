
import products from './data/products'
import Product from './Product'
import dirtyBiscoff from './assets/dirty-biscoff-300x300.webp'
import { Link } from 'react-router-dom'

function HomeScreen() {
  return (
    <>
    
      <section
        className="hero-section text-center d-flex align-items-center justify-content-center"
        style={{
          backgroundImage: `linear-gradient(rgba(0,0,0,0.55), rgba(0,0,0,0.65)), url(${dirtyBiscoff})`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
        }}
      >
        <div className="container py-5">
          <h1 className="display-3 fw-bold">
            Crave It. Sip It. Love It.
          </h1>

          <p className="lead my-4">
            Discover your next favorite cup at HUAN Coffee.
          </p>

          <Link to="/menu" className="btn btn-warning btn-lg">
            Shop Now
          </Link>
        </div>
      </section>

      
      <section className="container my-5">
        <div className="text-center mb-5">
          <h2 className="section-title display-5">
            Featured Drinks
          </h2>

          <p className="section-subtitle lead">
            Discover the drinks worth craving.
          </p>
        </div>

        <div className="row">
          {products.slice(0, 3).map((product) => (
            <div className="col-12 col-md-6 col-lg-4" key={product._id}>
              <Product product={product} />
            </div>
          ))}
        </div>

        <div className="text-center mt-4">
          <Link to="/menu" className="btn btn-outline-warning">
            Explore Full Menu
          </Link>
        </div>
      </section>
    </>
  )
}

export default HomeScreen
