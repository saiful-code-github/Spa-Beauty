import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import Slider from "react-slick";
import { HomePropularInfo } from "./HomePropularInfo";
import ButtonComponents from "./ButtonComponents";
const HomePopularSlider = () => {
    var settings = {
    dots: false,
    infinite: true,
    speed: 500,
    slidesToShow: 4,
    autoplay: true,
    autoplaySpeed: 4000,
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
        <div id="mobile_view">
          <Slider {...settings}>
            {HomePropularInfo.map((item, index) => (
              <div key={index} className="main_box flex justify-center items-center flex-col" style={{ alignItems: "center" }}>
                <img src={item.img} alt="" />
                <div className="text_info">
                  <h4>{item.heading}</h4>
                  <p>{item.para}</p>
                  {item.btns.map((btn, i) => (
                    <ButtonComponents text={btn.text} type="submit" key={i} className="shadow-2xl text-white" style={{ padding: "7px 20px", borderRadius: "25px", backgroundColor: "var(--balck)" }} />
                  ))}
                </div>
              </div>
            ))}
          </Slider>
        </div>
    )
}
export default HomePopularSlider;