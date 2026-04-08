import NavigationBar from "../../components/NavigationBar/NavigationBar";
import HomeBnr from "../../components/HomeBnr/HomeBnr";
import BookingBar from "../../components/BookingBar/BookingBar";
import Destinations from "../../components/Destinations/Destinations";
import Facilities from "../../components/Facilities/Facilities";
import Awards from "../../components/Awards/Awards";
import AboutUs from "../../components/AboutUs/AboutUs";
import TwoGallerySection from "../../components/TwoGallerySection/TwoGallerySection";
import ContactForm from "../../components/ContactForm/ContactForm";
import BlogSection from "../../components/BlogSection/BlogSection";

function Home() {
  return (
    <>
      <NavigationBar />
      <HomeBnr />
      <BookingBar />
      <Destinations />
      <Facilities />
      <AboutUs />
      <Awards />
      <TwoGallerySection />
      <ContactForm />
      <BlogSection />
    </>
  );
}

export default Home;