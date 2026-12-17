import "../style/Aboutus.css";
import image1 from "../assets/fulltshirt4.png";
import image3 from "../assets/makeimg1.jpg";
import image4 from "../assets/colour1bg.png";
import image5 from "../assets/leaf.png";
import image6 from "../assets/shield.jpg";
import image7 from "../assets/custom.jpg";
import image8 from "../assets/customer.jpg";

function Aboutus() {
    return(
        <>
        <div className="about_parent1">
            <h1 className="about_parent1_text1"><i>About Us</i></h1>
            <img className="about_parent1_img1" src={image1}/>
        </div>
        <div className="about_parent2">
            <h4 className="about_parent2_text1"><i>OUR STORY</i></h4>
            <img src={image4} className="about_parent2_img1"/>
            <h2 className="about_parent2_text2"><i>Bringing Colour to Your World</i></h2>
            <h6 className="about_parent2_text3"><i>At AXFashion,We believe that every t-shirt tells
                a story.Our journey began with a simple idea-to transform plain t-shirts into
                unique,vibrant pieces of art through the power of colour</i>
            </h6>
            <h6 className="about_parent2_text4"><i>We are a dedicated t-shirt dyeing company,offering
                high quality,eco-friendly dyeing services for individuals,businesses and brands.
                From bold solids to custom designs,we bring your ideas to life with vibrant colours 
                and long-lasting results.</i>
            </h6>
            <h6 className="about_parent2_text5"><i>Our mission is to make every t-shirt special
                -with creativity,quality and care,we add colour to your everyday wear.</i>
            </h6>
        </div>
        <div>
            <img src={image3} className="about_parent3_img1"/>
        </div>
        <div className="about_parent4">
            <div className="about_parent4_box1">
                <img className="about_parent4_img" src={image5}/>
                <h5 className="about_parent4_text1"><i>Eco-friendly Process</i></h5>
                <h6 className="about_parent4_text2"><i>We used safe andsustainable dyeing method</i></h6>
            </div>
            <div className="about_parent4_box1">
                <img className="about_parent4_img" src={image6}/>
                <h5 className="about_parent4_text1"><i>High Quality</i></h5>
                <h6 className="about_parent4_text2"><i>Vibrant colours that last wash after wash</i></h6>
            </div>
            <div className="about_parent4_box1">
                <img className="about_parent4_img" src={image7}/>
                <h5 className="about_parent4_text1"><i>Custom Designs</i></h5>
                <h6 className="about_parent4_text2"><i>Your style,Your colour,Your way</i></h6>
            </div>
            <div className="about_parent4_box1">
                <img className="about_parent4_img" src={image8}/>
                <h5 className="about_parent4_text1"><i>Customer Satisfaction</i></h5>
                <h6 className="about_parent4_text2"><i>We're with you at every step of the process</i></h6>
            </div>
            <h1 className="about_parent4_line1"></h1>
            <h1 className="about_parent4_line2"></h1>
            <h1 className="about_parent4_line3"></h1>
        </div>
        </>
    );
    
}
export default Aboutus;