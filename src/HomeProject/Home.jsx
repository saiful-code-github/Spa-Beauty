import HomeAbout from "./HomeAbout";
import HomeBanner from "./HomeBanner";
import HomeClient from "./HomeClinet";
import HomeContact from "./HomeContact";
import HomeGetTouch from "./HomeGetTouch";
import HomePopular from "./HomePopular";
import HomeProduct from "./HomeProduct";
import HomeTeam from "./HomeTeam";
import Layout from "./Layout";

const Home = () => {
    return (
       <Layout>
          {/* home banner */}
          <HomeBanner/>
          {/* about */}
          <HomeAbout/>
          {/* product */}
          <HomeProduct/>
          {/* popular */}
          <HomePopular/>
          {/* homeclient */}
          <HomeClient/>
          {/* home team */}
          <HomeTeam/>
          {/* home contact */}
          <HomeContact/>
          {/* home get */}
          <HomeGetTouch/>
       </Layout>
    )
}
export default Home;