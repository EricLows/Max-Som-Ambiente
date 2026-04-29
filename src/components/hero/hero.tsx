import "./hero.css";

import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faInstagram, faWhatsapp } from "@fortawesome/free-brands-svg-icons";
import { faEnvelope } from "@fortawesome/free-regular-svg-icons";

const logo = require("./../../assets/images/logo.png");

const hero = () => {
  return (
    <div className="hero itens-center-safe bg-[url('./assets/images/background.png')] bg-cover bg-center md:pt-20 md:pb-36 md:flex">
      <div className="heroLogoSpace flex justify-center pt-28 px-12 md:flex-1 md:pt-18 md:px-16">
        <img
          className="heroLogo object-scale-down max-h-full m-auto md:w-2/3"
          src={logo}
          alt=""
        />
      </div>
      <div className="heroTextSpace flex justify-center px-6 md:flex-1 md:px-12">
        <h1 className="heroText py-12 px-1 text-[4vw] font-bold self-center text-center md:flex-1 md:pt-28 md:text-[#ddd] md:tracking-wide md:text-[32px] md:leading-[1.2]">
          INSTALAÇÃO DE SOM AMBIENTE PARA LOCAIS PÚBLICOS E COMERCIAIS EM
          CURITIBA E REGIÃO.
        </h1>
      </div>

      <div className="heroIcons flex absolute right-2 top-1 text-[40px] text-[#111] md:text-[50px] md:text-[#ddd] md:right-5 md:top-5">
        <div
          className="heroIcon"
          onClick={() =>
            window.open("https://api.whatsapp.com/send?phone=41996074017")
          }
        >
          <FontAwesomeIcon className="contactsPhoneIcon" icon={faWhatsapp} />
        </div>

        <div
          className="heroIcon"
          onClick={() =>
            window.open("https://www.instagram.com/maxsomambiente/")
          }
        >
          <FontAwesomeIcon
            className="contactsInstagramItem"
            icon={faInstagram}
          />
        </div>

        <div
          className="heroIcon ml-1"
          onClick={() => window.open("mailto:maxsomambiente@gmail.com")}
        >
          <FontAwesomeIcon className="contactsEmailIcon" icon={faEnvelope} />
        </div>
      </div>
    </div>
  );
};

export default hero;
