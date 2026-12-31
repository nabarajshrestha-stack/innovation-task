import SectionHeading from './SectionHeading.jsx'

export default function Features() {
  return (
    <section id="features" className="section">
      <div className="container">
        <SectionHeading
          eyebrow="Services"
          title="Why choose us"
          subtitle="Everything you need for a smooth and reliable shopping experience."
        />
        <div className="features-grid">
          <div className="feature-card">
            <h3>Fast Delivery</h3>
            <p>Orders are packed quickly and delivered within a few business days.</p>
          </div>
          <div className="feature-card">
            <h3>Secure Shopping</h3>
            <p>Simple checkout with safe payment options and clear order details.</p>
          </div>
          <div className="feature-card">
            <h3>Easy Returns</h3>
            <p>Changed your mind? Enjoy a simple 7-day return policy on products.</p>
          </div>
          <div className="feature-card">
            <h3>24/7 Support</h3>
            <p>Our friendly team is ready to help with product and order questions.</p>
          </div>
        </div>
      </div>
    </section>
  )
}
