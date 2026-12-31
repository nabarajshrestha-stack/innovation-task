import SectionHeading from './SectionHeading.jsx'

export default function About() {
  return (
    <section id="about" className="section">
      <div className="container">
        <SectionHeading
          eyebrow="About"
          title="Who we are"
          subtitle="A simple storefront built to make online shopping clear and easy."
        />
        <div className="about">
          <div className="text">
            <p>
              Aadim Innovation creates simple and reliable digital experiences
              for modern businesses. Our store brings together popular
              products with clear pricing, honest ratings and useful details.
            </p>
            <p>
              From everyday home essentials to fashion, electronics and books,
              every product is easy to browse, compare and view in detail.
              Our goal is to make shopping fast, friendly and stress-free.
            </p>
            <p>
              We focus on clean design, responsive layouts and helpful support
              so customers can find what they need on any device.
            </p>
            <ul className="list">
              <li>Quality products with clear descriptions</li>
              <li>Transparent prices and discount details</li>
              <li>Fast, responsive and mobile-friendly design</li>
              <li>Simple ordering with friendly customer support</li>
            </ul>
          </div>
          <img className="photo" src="/photo.svg" alt="Simple placeholder photo" />
        </div>
      </div>
    </section>
  )
}
