import products from './data/products'
import Product from './Product'

function MenuScreen() {
  return (
    <div className="container my-5">
      <div className="text-center mb-5">
        <h1 className="display-4 fw-bold">Our Menu</h1>
        <p className="lead">
          Find your next favorite cup.
        </p>
      </div>

      <div className="row">
        {products.map((product) => (
          <div className="col-12 col-md-6 col-lg-4" key={product._id}>
            <Product product={product} />
          </div>
        ))}
      </div>
    </div>
  )
}

export default MenuScreen