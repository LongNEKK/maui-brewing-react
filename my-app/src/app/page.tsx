import Image from "next/image";

import "bootstrap/dist/css/bootstrap.min.css";
import './style.css';
import 'bootstrap-icons/font/bootstrap-icons.css';


const TopMenu = () => (
   <div className="bg-dark text-light p-3 container-fluid">
        <nav className="navbar navbar-expand-lg navbar-dark">
          <div className="container">
            <a href="#" className="navbar-brand">
              <Image
                src="/maui-cropped-Logo-1.png"
                alt="Maui Brewing Co. Logo"
                width = {300}
                height = {50}
                className=""
              />
            </a>
            <button
              className="navbar-toggler"
              type="button"
              data-bs-toggle="collapse"
              data-bs-target="#basic-navbar-nav"
              aria-controls="basic-navbar-nav"
              aria-expanded="false"
              aria-label="Toggle navigation"
            >
              <span className="navbar-toggler-icon"></span>
            </button>
            <div className="collapse navbar-collapse" id="basic-navbar-nav">
              <div className="justify-content-center navbar-nav">
                <a href="#" className="nav-link"></a>
                <a href="#" className="nav-link"></a>
                <a href="#" className="nav-link">
                  <Image
                    src="/maui.png"
                    alt="Maui Island"
                    height={50}
                    width={50}
                    className=""
                  />
                </a>
                <a href="#" className="nav-link">
                  SOUTH MAUI
                  <br />
                  <strong>KIHEI</strong>
                </a>
                <a href="#" className="nav-link">
                  <Image
                    src="/maui.png"
                    alt="Maui Island"
                    height={50}
                    width={50}
                    className=""
                  />
                </a>
                <a href="#" className="nav-link">
                  WEST MAUI
                  <br />
                  <strong>KA&apos;ANAPALI</strong>
                </a>
                <a href="#" className="nav-link">
                  <Image
                    src="/oahu.png"
                    alt="Oahu Island"
                    height={50}
                    width={50}
                    className=""
                  />
                </a>
                <a href="#" className="nav-link">
                  OAHU
                  <br />
                  <strong>KAILUA</strong>
                </a>
                <a href="#" className="nav-link">
                  <Image
                    src="/oahu.png"
                    alt="Oahu Island"
                    height={50}
                    width={50}
                    className=""
                  />
                </a>
                <a href="#" className="nav-link">
                  OAHU
                  <br />
                  <strong>WAIKIKI</strong>
                </a>
              </div>
              <div className="justify-content-end navbar-nav">
                <a href="#" className="nav-link"></a>
                <a href="#" className="nav-link"></a>
                <a href="#" className="nav-link"></a>
                <a href="#" className="nav-link"></a>
                <a href="#" className="nav-link"></a>
                <a href="#" className="nav-link">
                  <Image
                    src="/hamburger.png"
                    alt="Menu"
                    height={30}
                    width={30}
                    className=""
                  />
                </a>
              </div>
            </div>
          </div>
        </nav>
      </div>
);
const Body = () => (
<div id="centerText" className="align-items-center justify-content-center row">
        <div id="centerTextBox" className="text-center col-4">
          <h1>Brewery-to-Table Dining</h1>
          <h2>in the heart of Kailua</h2>
        </div>
      </div>
);

const FooterMenu = () => (
        <footer id="bottomMenu" className="footer mt-auto py-3 bg-dark">
        <div className="container">
          <div className="row">
            <div className="col">
              <Image
                src="/maui-cropped-Logo-1.png"
                alt="Maui Brewing Co. Logo"
                width={200}
                height = {50}
                className=""
              />
            </div>
            <div className="col">
              <h3>MAUI</h3>
              <br />
              KIHEI
              <br /> KA&apos;ANAPALI
            </div>
            <div className="col">
              <h3>OAHU</h3>
              <br /> KAILUA
              <br /> WAIKIKI
            </div>
            <div className="col">
              BREWERY
              <br /> CONTACT US
              <br /> GIFT CARDS
            </div>
            <div className="col">
              NEWSLETTER
              <br />
              <input type="email" placeholder="Enter Email" />
              <button type="button" className="btn btn-primary">
                SUBMIT
              </button>
              <br />
              <i className="bi bi-facebook mx-2" style={{ width: 35 }}></i>
              <i className="bi bi-twitter mx-2" style={{ width: 35 }}></i>
              <i className="bi bi-instagram mx-2" style={{ width: 35 }}></i>
              <i className="bi bi-linkedin mx-2" style={{ width: 35 }}></i>
            </div>
          </div>
        </div>
      </footer>
);
export default function Home() {
  return (
    <main>
        <TopMenu/>
        <Body/>
        <FooterMenu/>
    </main>
  );
}
