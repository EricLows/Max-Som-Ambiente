import "./carousel.css";

import carousel1 from "../../assets/images/carousel/carousel1.png";
import carousel2 from "../../assets/images/carousel/carousel2.png";
import carousel3 from "../../assets/images/carousel/carousel3.png";
import carousel4 from "../../assets/images/carousel/carousel4.png";
import carousel5 from "../../assets/images/carousel/carousel5.png";
import carousel6 from "../../assets/images/carousel/carousel6.png";

function getCard(title: string, img: string) {
  return (
    <div className="card">
      <img className="cardImage" src={img} alt={title} />
      <p className="font-[2.5vw] m-[4px] text-[#333] md:m-[8px] md:text-[26px]">
        {title}
      </p>
    </div>
  );
}

function getGroup(ariaHidden: boolean = false) {
  return (
    <div
      className="flex items-center justify-start carousel-animated"
      aria-hidden={ariaHidden}
    >
      {getCard("Supermercados", carousel1)}
      {getCard("Academias", carousel2)}
      {getCard("Igrejas", carousel3)}
      {getCard("Escritórios", carousel4)}
      {getCard("Lojas", carousel5)}
      {getCard("Concessionárias", carousel6)}
    </div>
  );
}

const carousel = () => {
  return (
    <div>
      <p className="text-center mt-10 mb-8 text-xl text-black text-[1.8em] md:text-[32px] md:mt-12 md:mb-8">
        ONDE ATUAMOS
      </p>
      <div className="w-full overflow-x-auto mb-4 flex no-scrollbar">
        {getGroup(false)}
        {getGroup(true)}
      </div>
    </div>
  );
};

export default carousel;
