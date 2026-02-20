import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import Slider from "react-slick";
import { HomeProductInfo } from "./HomeProductnfo";
import './CssFile/homeproduct.scss';
const HomeProduct = () => {
     var settings = {
    dots: false,
    infinite: true,
    speed: 500,
    slidesToShow: 4,
    autoplay:true,
    autoplaySpeed:4000,
    slidesToScroll: 1,
    initialSlide: 0,
    responsive: [
      {
        breakpoint: 1024,
        settings: {
          slidesToShow: 3,
          slidesToScroll: 3,
          infinite: true,
          dots: true
        }
      },
      {
        breakpoint: 600,
        settings: {
          slidesToShow: 2,
          slidesToScroll: 2,
          initialSlide: 2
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
        <section id="productSec">
            <Slider {...settings}>
                {HomeProductInfo.map((item, i)=>(
                   <div key={i} className="main_box">
                       <img src={item.img} alt="" className="mainImg"/>
                       <div className="overlay">
                          <img src={item.logo} alt="" />
                          <h5>{item.heading}</h5>
                       </div>
                   </div>
                ))}
            </Slider>

        </section>
    )
}
export default HomeProduct;