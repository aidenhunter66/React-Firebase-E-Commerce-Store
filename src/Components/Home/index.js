import React from "react";
import "./index.scss";
import banner from "../../Assets/bannerTwo.jpg";
import Product from "../Product";
import waterBottle from "../../Assets/waterBottle.jpg";
import steamer from "../../Assets/steamer.jpg";
import clinique from "../../Assets/clinique.jpg";
import pencilCase from "../../Assets/pencilCase.jpg";
import mouse from "../../Assets/mouse.jpg";
import tv from "../../Assets/tv.jpg";
function Home() {
  return (
    <div className="home">
      <div className="home_container">
        <img className="home_image" src={banner} alt="Prime video planner" />

        <div className="home_row_start">
          <Product
            title="Water Bottle 40 oz Insulated with Straw, Coolflask Stainless Steel Metal 3 Lids Water Flask for Sports or Office, Keep Cold 48H Hot 24H, Samurai Cyan"
            price={29.99}
            image={
              waterBottle
            }
            rating={4}
            id="0067"
          />
          <Product
            title="OGHom Steamer for Clothes, Handheld Clothing Steamer for Garment, 240ml Big Capacity 700W Portable Travel Steam Iron (Only for 120V)"
            price={26.99}
            rating={5}
            image={steamer}
            id="1234"
          />
        </div>

        <div className="home_row">
          <Product
            title="Clinique 3-Step Dramatically Different Moisturizing Oil Free Gel For Combination Oily to Oily Skin Types"
            rating={5}
            price={34.00}
            image={clinique}
            id="4080"
          />
          <Product
            title="Storex Pencil Case, 8.38 x 5.63 x 2.5 Inches, Opaque Blue, Box of 12 (61623A12C)"
            rating={5}
            price={9.99}
            image={pencilCase}
            id="3100"
          />
          <Product
            title="Logitech G305 Lightspeed Wireless Gaming Mouse, Hero 12K Sensor, 12,000 DPI, Lightweight, 6 Programmable Buttons, 250h Battery Life, On-Board Memory, PC/Mac - Black"
            price={29.99}
            rating={5}
            image={mouse}
            id="1123"
          />
        </div>

        <div className="home_row">
          <Product
            title="65-Inch Class U85 Series QD-Mini LED 4K UHD Google Smart TV - QLED, HDR 1000 nits, 7000:1 Contrast, 144Hz Game Mode Pro, 288Hz DLG, Dolby Vision IQ, Dolby Atmos, Slim Unibody (65U85, 2025)"
            price={299.99}
            rating={5}
            image={tv}
            id="0000"
          />
        </div>
      </div>
    </div>
  );
}

export default Home;
