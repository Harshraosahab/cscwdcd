import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar/Navbar";
import HeroSection from "./components/HeroSection/HeroSection";
import CategoryGrid from "./components/CategoryGrid/CategoryGrid";
import JobCard from "./components/JobCard/JobCard";
import AdsSection from "./components/AdsSection/AdsSection";
import WhyChooseUs from "./components/WhyChooseUs/WhyChooseUs";
import Footer from "./components/Footer/Footer";
import Category from "./pages/Category/Category";
import JobDetails from "./pages/JobDetails/JobDetails";
import AdmitCardsPage from "./pages/AdmitCards/AdmitCard";
import ResultsPage from "./pages/Results/Results"; 
import SyllabusPage from "./pages/Syllabus/Syllabus";
import About from "./pages/About/About";
import Contact from "./pages/Contact/Contact";  
import PrivacyPolicy from "./pages/PrivacyPolicy/PrivacyPolicy";
import Terms from "./pages/Terms/Terms";
import FAQs from "./pages/FAQs/FAQs";
import Help from "./pages/Help/Help";

const App = () => {
  return (
    <Router>
      <Navbar />
      <Routes>
        
        <Route
          path="/"
          element={
            <>
              <HeroSection />
              <CategoryGrid />
              <JobCard />
              <AdsSection />
              <WhyChooseUs />
              <Footer />
            </>
          }
        />

        <Route path="/category/:categoryName" element={<Category />} />
        <Route path="/job/:id" element={<JobDetails />} />
        <Route path="/admit-cards" element={<AdmitCardsPage />} />
        <Route path="/results" element={<ResultsPage />} />
        <Route path="/syllabus" element={<SyllabusPage />} />
        <Route path="/about" element={<About />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/privacy-policy" element={<PrivacyPolicy />} />
        <Route path="/terms" element={<Terms />} />
        <Route path="/faqs" element={<FAQs />} />
        <Route path="/help" element={<Help />} />
      </Routes>
    </Router>
  );
};

export default App;
