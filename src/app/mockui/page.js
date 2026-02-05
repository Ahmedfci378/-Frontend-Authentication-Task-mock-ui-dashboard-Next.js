'use client'

export default function ProductPage() {
    const ratings = [
  { star: 5, percent: 67 },
  { star: 4, percent: 15 },
  { star: 3, percent: 6 },
  { star: 2, percent: 3 },
  { star: 1, percent: 9 },
]

  return (
    <>
    <header className="border-bottom bg-white">
      <div className="container">
        <div className="d-flex align-items-center justify-content-between py-3">

          {/* Logo */}
          <div className="d-flex align-items-center gap-2">
            <img src="/1.png" alt="TinyTales" height={36} />
          </div>

          {/* Nav Links */}
          <ul className="nav align-items-center gap-4">
            <li className="nav-item d-flex align-items-center gap-2 text-muted">
              <i className="bi bi-house"></i>
              Home
            </li>
            <li className="nav-item d-flex align-items-center gap-2 text-muted">
              <i className="bi bi-grid"></i>
              Our Category
            </li>
            <li className="nav-item d-flex align-items-center gap-2 text-muted">
              <i className="bi bi-info-circle"></i>
              About Us
            </li>
            <li className="nav-item d-flex align-items-center gap-2 text-muted">
              <i className="bi bi-telephone"></i>
              Contact Us
            </li>
            <li className="nav-item d-flex align-items-center gap-2 text-muted">
              <i className="bi bi-question-circle"></i>
              FAQs
            </li>
          </ul>

          {/* Icons */}
          <div className="d-flex align-items-center gap-3">
            <i className="bi bi-bag fs-5"></i>
            <i className="bi bi-bell fs-5"></i>
            <i className="bi bi-heart fs-5"></i>

            <div className="d-flex align-items-center gap-1">
              <span>EN</span>
              <i className="bi bi-chevron-down"></i>
            </div>

            <i className="bi bi-person fs-5"></i>
          </div>

        </div>
      </div>
    </header>

     {/* Hero Section */}
      <section
        className="d-flex align-items-center justify-content-center text-center"
        style={{
          height: '220px',
          backgroundColor: '#F5F5F5',
        
        }}
      >
        <h1 className="fw-bold">Product Details</h1>
      </section>

    <div className="container my-5">

      {/* Breadcrumb */}
      <nav aria-label="breadcrumb">
        <ol className="breadcrumb">
          <li className="breadcrumb-item">Home</li>
          <li className="breadcrumb-item">Our Category</li>
          <li className="breadcrumb-item active">Product Details</li>
        </ol>
      </nav>

      {/* Product Section */}
      <div className="row g-5">

        {/* Images */}
        <div className="col-md-6">
          <img
            src="/main.png"
            className="img-fluid rounded mb-3"
            alt="product"
          />

          {/* thumbnails + quantity + cart */}
          <div className="row align-items-center mt-3">

            {/* thumbnails */}
            <div className="col-8 d-flex gap-3">
              {['7.png', '8.png', '9.png'].map(i => (
                <img
                  key={i}
                  src={`/${i}`}
                  className="img-thumbnail"
                  alt=""
                  style={{
                    width: 180,
                    height: 180,
                    objectFit: 'cover'
                  }}
                />
              ))}
            </div>

            {/* quantity + add to cart */}
            <div className="col-4">
              <div
                className="d-flex align-items-center gap-3"
                style={{ marginLeft: 160 }}   // ✅ الإبعاد الإضافي
              >

                <div
                  className="input-group flex-nowrap"
                  style={{ width: 130,backgroundColor: '#F5F5F5', borderRadius: 8 }}
                >
                  <button className="btn btn-outline-secondary px-3">-</button>
                 <span
                    className="d-flex align-items-center justify-content-center border fw-semibold"
                    style={{
                        width: 50,
                        height: 38,
                        fontFamily: 'monospace',
                        fontSize: 16,
                        letterSpacing: '2px'
                    }}
                    >
                    01
                    </span>


                  <button className="btn btn-outline-secondary px-3">+</button>
                </div>

                <h5 className="mb-0 fw-semibold">$300.00</h5>

                <button
                  className="btn text-white px-3"
                  style={{ backgroundColor: '#BE968E', whiteSpace: 'nowrap',marginLeft: 80 }}
                >
                  <i className="bi bi-cart me-2" ></i>
                  Add To Cart
                </button>

              </div>
            </div>

          </div>
        </div>

        {/* Info */}
        <div className="col-md-6">
        <span
        className="badge mb-2 px-3 py-2"
        style={{
            backgroundColor: '#fff',
            color: '#BE968E',
            fontSize: '0.9rem',
            fontWeight: 500,
            borderRadius: '8px',
            border: '1px solid #BE968E',
        }}
        >
        T-Shirt
        </span>
        <img
        src="/12.png"
        alt=""
        style={{
            position: 'absolute',
            right: 50
        }}
        />


          <h3 className="fw-bold">
            J.VER Man Shirts Solid Long Sleeve Stretch Wrinkle-Free With Blue
          </h3>

          <h4 className="text-danger mt-3">
            $300 <del className="text-muted fs-6">$360</del>
          </h4>
            <p>this price is exlusive of taxes</p>
          <p className="text-muted mt-3">
            Lorem ipsum dolor sit amet, consectetur adipiscing elit.
          </p>
          <p className="text-muted mt-3">
            Lorem ipsum dolor sit amet, consectetur adipiscing elit.
          </p>

          <div className="mb-3">
            <label className="form-label">Type</label>
            <select className="form-select">
              <option>Cotton</option>
            </select>
          </div>

          <div className="mb-3">
            <label className="form-label">Size</label>
            <select className="form-select">
              <option>2XL</option>
            </select>
          </div>

          <div className="mb-4">
            <label className="form-label d-block">Colors</label>
            <div className="d-flex gap-2">
              {['red', '#B8CCDA', '#988755', '#7198C8', '#5D5D5B'].map((color, index) => (
  <div
    key={color}
    className="text-center"
    style={{ cursor: 'pointer' }}
  >
    {/* الدائرة الخارجية */}
    <div
      style={{
        width: 52,
        height: 52,
        borderRadius: '50%',
        border: `2px solid ${index === 1 ? '#000' : '#B8CCDA'}`, // 👈 رقم 2 بوردر أسود
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        margin: '0 auto'
      }}
    >
      {/* الدائرة الداخلية */}
      <span
        style={{
          width: 28,
          height: 28,
          borderRadius: '50%',
          backgroundColor: color
        }}
      />
    </div>

    {/* اسم اللون (بس للدائرة رقم 2) */}
    {index === 1 && (
      <small className="d-block mt-1 fw-medium">
        blue
      </small>
    )}
  </div>
))}


            </div>
          </div>
        </div>
      </div>


      {/* Reviews */}
      <hr className="my-5" />
      <p className="text-muted">Ratings and reviews</p>

      <div className="row align-items-center">

        <div className="col-md-3">
          <h1 className="fw-bold display-1 lh-1 mb-1">4,5</h1>
          <p className="text-muted mb-0">Rating</p>
        </div>

       <div className="col-md-6">
  {ratings.map(item => (
    <div
      key={item.star}
      className="d-flex align-items-center mb-2"
    >
      {/* stars */}
      <span className="me-2" style={{ width: 40 }}>
        {item.star} ★
      </span>

      {/* progress */}
      <div
        className="progress flex-grow-1"
        style={{
          height: 8,
          backgroundColor: '#E9ECEF',
          borderRadius: 10
        }}
      >
        <div
          className="progress-bar"
          style={{
            width: `${item.percent}%`,
            backgroundColor: '#BE968E',
            borderRadius: 10
          }}
        />
      </div>

      {/* percentage */}
        <span
            className="ms-3 text-muted"
            style={{ width: 40 }}
        >
            {item.percent}%
        </span>
        </div>
    ))}
    </div>


        <div className="col-md-3 text-end">
          <p className="text-muted mb-1">Total Reviews</p>
          <h1 className="fw-bold display-6 lh-1 mb-3">3.0k</h1>
          <button
            className="btn btn-sm text-white"
            style={{ backgroundColor: '#BE968E' }}
          >
            Add Comment
          </button>
        </div>

      </div>

      {/* Comments */}
   <div className="mt-4">

  {[1, 2, 3].map(i => (
    <div key={i} className="border-bottom py-4">

      <div className="d-flex gap-3">

        {/* Avatar */}
       

        {/* Content */}
        <div className="flex-grow-1">

          {/* Name + Stars */}
          <div className="d-flex align-items-center mb-2">
            <h6 className="fw-bold mb-0">Alex Dwaien</h6>
            <div style={{ color: '#BE968E', fontSize: 14 }}>
              ★★★★☆
            </div>
            <span className="ms-auto text-muted" style={{ fontSize: 13 }}>
                4 months ago
        </span>
          </div>
         

          {/* Paragraph */}
          <p className="text-muted mb-0">
            Lorem ipsum dolor sit amet, consectetur adipiscing elit Sed do eiusmod tempor et dolore magna aliqua et dolore magna aliqua et dolore magna aliqua .
            Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua et dolore magna aliqua.
          </p>

        </div>
      </div>

    </div>
  ))}

</div>

    <div className="d-flex justify-content-center my-4">
  <span
    className="px-4 py-2"
    style={{
      backgroundColor: '#FAF8F7',
      border: '1px solid #efebea',
      borderRadius: 6,
      cursor: 'pointer'
    }}
  >
    <span style={{ color: '#BE968E', fontWeight: 500 }}>
      View more comments
    </span>
  </span>
</div>




   {/* Similar Items */}
        <h4 className="mt-5 mb-4 fw-bold">Similar Items</h4>

        <div className="row g-4">
  {['2.png', '3.png', '4.png', '5.png'].map(i => (
    <div key={i} className="col-6 col-md-3">
      <div className="card h-100 position-relative" 
       style={{
    border: '1px solid #efebea',
    borderRadius: 8,
    backgroundColor: '#fff'
  }}
      >

        {/* symbols */}
            <div
        className="position-absolute d-flex gap-2"
            style={{ top: 0, right: 0, zIndex: 2 }}
        >
        {/* bag + */}
        <span
            className="bg-white rounded-circle d-flex align-items-center justify-content-center shadow"
            style={{ width: 34, height: 34, cursor: 'pointer' }}
        >
            <i className="bi bi-bag-plus"></i>
        </span>

        {/* heart */}
        <span
            className="bg-white rounded-circle d-flex align-items-center justify-content-center shadow"
            style={{ width: 34, height: 34, cursor: 'pointer' }}
        >
            <i className="bi bi-heart"></i>
        </span>
        </div>

        {/* image */}
        <img
          src={`/${i}`}
          className="card-img-top rounded"
          alt="product"
       
        />

        <div className="card-body px-0">

          {/* name + rating */}
          <div className="d-flex justify-content-between align-items-center mb-1">
            <h6 className="fw-semibold mb-0">Dress Item</h6>

            <div className="d-flex align-items-center gap-1">
              <span className="fw-semibold small">4.5</span>
              <i
                className="bi bi-star-fill"
                style={{ color: '#FFC107', fontSize: 13 }}
              />
          <span
            style={{
            fontSize: 12,
            color: '#999'
            }}
        >
            (2910)
        </span>
            </div>
          </div>

          {/* description */}
          <p className="text-muted small mb-2">
            J.VER Women's Dress Shirts Solid Long Sleeve Stretch Wrinkle-Free With Yello ..          </p>

          {/* price + colors */}
          <div className="d-flex justify-content-between align-items-center">
            <div>
              <span className="fw-bold me-2">AED 900</span>
              <span className="text-muted small text-decoration-line-through">
                AED 1300
              </span>
            </div>

            <div className="d-flex gap-2">
              {['#000', '#777', '#BE968E'].map(color => (
                <span
                  key={color}
                  className="rounded-circle border"
                  style={{
                    width: 16,
                    height: 16,
                    backgroundColor: color
                  }}
                />
              ))}

              <span
            style={{
            fontSize: 15,
            color: '#777',
            marginLeft: 4
            }}
            >
            +2
             </span>
            </div>
          </div>

        </div>
      </div>
    </div>
  ))}
</div>





    </div>

    <div className="d-flex justify-content-center align-items-center">
  <img src="/11.png" alt="banner" className="img-fluid" />
</div>

    <footer
  className="text-light mt-5"
 style={{
  backgroundImage: `
    linear-gradient(
      rgba(60, 50, 38, 0.8),
      rgba(60, 50, 38, 0.8)
    ),
    url('/10.png')
  `,
  backgroundSize: 'cover',
  backgroundPosition: 'top center',
  backgroundRepeat: 'no-repeat'
}}


>
  <div className="container py-5">
    <div className="row g-4">

      {/* About */}
      <div className="col-md-4">
        <img src="/1.png" alt="TinyTales" style={{ height: 45 }} />
        <p className="mt-3 text-light opacity-75">
          Ipsam in eos qui consequatur ab cum maxime.
          Soluta dolore quae ipsam in eos qui consequatur ab.
          Soluta dolor quae.
        </p>
      </div>

      {/* Let Us Help */}
      <div className="col-md-2">
        <h5 className="mb-3">Let Us Help</h5>
        <ul className="list-unstyled opacity-75">
          <li className="mb-2">My Account</li>
          <li className="mb-2">FAQs</li>
          <li className="mb-2">Categories</li>
          <li>All Products</li>
        </ul>
      </div>

      {/* Policies */}
      <div className="col-md-3">
        <h5 className="mb-3">Policies</h5>
        <ul className="list-unstyled opacity-75">
          <li className="mb-2">Refund Policy</li>
          <li className="mb-2">About Us</li>
          <li className="mb-2">Cancellation Policy</li>
          <li className="mb-2">Terms and Conditions</li>
          <li>Privacy Policy</li>
        </ul>
      </div>

      {/* Email */}
      <div className="col-md-3">
        <h5 className="mb-3">Send Email</h5>

        <div className="d-flex mb-4">
          <input
            type="email"
            className="form-control rounded-start"
            placeholder="Email address"
          />
          <button
            className="btn text-white rounded-end px-4"
            style={{ backgroundColor: '#BE968E' }}
          >
            Send
          </button>
        </div>

        <h6 className="mb-2">Follow Us</h6>
        <div className="d-flex gap-3 fs-5">
          <i className="bi bi-facebook"></i>
          <i className="bi bi-twitter"></i>
          <i className="bi bi-instagram"></i>
          <i className="bi bi-linkedin"></i>
          <i className="bi bi-whatsapp"></i>
          <i className="bi bi-telegram"></i>
        </div>
      </div>

    </div>
  </div>
</footer>


    </>
  )
}
