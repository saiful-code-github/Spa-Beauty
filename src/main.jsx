import { createRoot } from 'react-dom/client'
import './index.css'
import './App.css';
import '@coreui/coreui/dist/css/coreui.min.css';
import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap-icons/font/bootstrap-icons.css';
// import TikTakTeoApp from './TikTakTeo/TikTakTeoApp';
// import App from './App';
import 'animate.css';
import { BrowserRouter as Router } from 'react-router-dom';
import HomeApp from './HomeProject/HomeApp';
createRoot(document.getElementById('root')).render(
    // <App/>
    // <TikTakTeoApp/>
    <Router>
         <HomeApp/>
     </Router>
)
