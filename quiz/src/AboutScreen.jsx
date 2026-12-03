
function AboutScreen() {
  return (
    <div className="container my-5">
      <div className="text-center mb-5">
        <h1 className="section-title display-4">
          About HUAN Coffee
        </h1>

        <p className="section-subtitle lead">
          More than coffee. A moment worth enjoying.
        </p>
      </div>

      <div className="row align-items-center justify-content-center">
        <div className="col-12 col-md-8">
          <div className="p-4 p-md-5 rounded shadow-sm" style={{ backgroundColor: '#fffaf2' }}>
            <h2 className="section-title mb-3">Our Story</h2>

            <p className="section-subtitle">
              HUAN Coffee brings people together through coffee
              and memorable moments. We believe every cup should
              be something worth looking forward to.
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}

export default AboutScreen
