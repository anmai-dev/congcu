import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Navbar from './component/navbar';
import Footer from './component/Footer';
import Homepage from './page/Homepage';
import Loginpage from './page/Loginpage';
import Registerpage from './page/Registerpage';
// import BannerHome from './component/BannerHome';
import ListBooks from './component/ListBooks';
import Search from './component/Search';
import Thongtincn from './component/Thongtincn';
import Quanlisach from './component/Quanlisach';
import Tksach from './component/Tksach';
import Giohang from './component/Giohang';


const App = () => {
  return (
    <BrowserRouter>
      <Navbar />
      <Routes>
        <Route
          path="/"
          element={
            <>
              <Homepage />
              <ListBooks />
            </>
          }
        />
        <Route path="/login" element={<Loginpage />} />
        <Route path="/register" element={<Registerpage />} />
        <Route path="/search" element={<Search />} />
        <Route path="/thongtincn" element={<Thongtincn />} />
        <Route path="/quanlisach" element={<Quanlisach />} />
        <Route path="/tksach" element={<Tksach />} />
        <Route path="/giohang" element={<Giohang />} />

      </Routes>
      <Footer />
    </BrowserRouter>
  );
};

export default App;