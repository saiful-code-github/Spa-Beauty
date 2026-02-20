import { CContainer } from "@coreui/react";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import Slider from "react-slick";
import { HomeClientInfo } from "./HomeClientInfo";
import './CssFile/homeclient.scss';
const HomeClient = () => {
  var settings = {
    dots: true,
    infinite: true,
    speed: 500,
    slidesToShow: 1,
    autoplay: true,
    autoplaySpeed: 4000,
    slidesToScroll: 1,
    initialSlide: 0,
    responsive: [
      {
        breakpoint: 1024,
        settings: {
          slidesToShow: 1,
          slidesToScroll: 1,
          infinite: true,
          dots: true
        }
      },
      {
        breakpoint: 600,
        settings: {
          slidesToShow: 1,
          slidesToScroll: 1,
          initialSlide: 1
        }
      },
      {
        breakpoint: 480,
        settings: {
          slidesToShow: 1,
          slidesToScroll: 1
        }
      }
    ]
  };
  return (
    <section id="homeClientSec">
      <CContainer>
        <Slider {...settings}>
          {HomeClientInfo.map((item, i) => {
            const animations = ["zoom-in-up", "zoom-in", "zoom-in-down"];
            return (
              <div key={i} className="main_box" data-aos={animations[i]}
                data-aos-easing="linear"
                data-aos-duration="1000">
                <span>{item.icon}</span>
                <p>{item.para}</p>
                <img src={item.img} alt="" />
                <h4>{item.name} <span>{item.profession}</span></h4>
              </div>
            )
          })}
        </Slider>
      </CContainer>
    </section>
  )
}
export default HomeClient;