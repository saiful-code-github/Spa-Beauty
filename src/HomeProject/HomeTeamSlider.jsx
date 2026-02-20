import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import Slider from "react-slick";
import { HomeTeamInfo } from "./HomeTeamInfo";
import { Link } from "react-router-dom";
const HomeTeamSlider = () => {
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
                {HomeTeamInfo.map((item, index) => {
                    const { img, name, profession, icons } = item;
                    return (
                        <div key={index}>
                            <div className="main_box">
                                <img src={img} alt="" />
                                <div className="overlay">
                                    <h4>{name}</h4>
                                    <h6>{profession}</h6>
                                    <ul>
                                        {icons.map((icon, i) => (
                                            <li key={i}>
                                                <Link to={icon.link}>{icon.icon}</Link>
                                            </li>
                                        ))}
                                    </ul>
                                </div>
                            </div>
                        </div>
                    )
                })}
            </Slider>
        </div>
    )
}
export default HomeTeamSlider;