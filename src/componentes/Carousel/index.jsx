import BsCarousel from 'react-bootstrap/Carousel'
// import ExampleCarouselImage from 'components/ExampleCarouselImage'

function Carousel() {
  return (
    <BsCarousel>
      <BsCarousel.Item>
        <img
          className="d-block w-50"
          src="https://picsum.photos/id/1/200/300"
          alt="foto"
        />
        <BsCarousel.Caption>
          <h3>First slide label</h3>
          <p>Nulla vitae elit libero, a pharetra augue mollis interdum.</p>
        </BsCarousel.Caption>
      </BsCarousel.Item>
      <BsCarousel.Item>
        <img
          className="d-block w-50"
          src="https://picsum.photos/id/1/200/300"
          alt="foto"
        />
        <BsCarousel.Caption>
          <h3>Second slide label</h3>
          <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit.</p>
        </BsCarousel.Caption>
      </BsCarousel.Item>
      <BsCarousel.Item>
        <img
          className="d-block w-50"
          src="https://picsum.photos/id/1/200/300"
          alt="foto"
        />
        <BsCarousel.Caption>
          <h3>Third slide label</h3>
          <p>
            Praesent commodo cursus magna, vel scelerisque nisl consectetur.
          </p>
        </BsCarousel.Caption>
      </BsCarousel.Item>
    </BsCarousel>
  )
}

export default Carousel
