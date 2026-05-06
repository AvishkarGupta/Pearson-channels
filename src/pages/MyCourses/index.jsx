import VideoCrads from "../../components/GeneralChemistry/MyCourses/Cards";
import FeatureCard from "../../components/GeneralChemistry/MyCourses/FeatureAddertisement";
import FeatureMobilAPP from "../../components/GeneralChemistry/MyCourses/FeatureModileApp";
import HeadingBanner from "../../components/GeneralChemistry/MyCourses/HeadingBanner";
import HeroSection from "../../components/GeneralChemistry/MyCourses/HeroSection";
import { heading1, heading2, cardData } from "../../mock/GeneralChemistry/MyCourses/VideoCards/data";

function MyCourse() {

  return (
    <div className="p-0 bg-main text-text">
      <HeroSection />
      <HeadingBanner />
      <FeatureCard />
      <VideoCrads heading={heading1} button={true} cardData={cardData} />
      <FeatureMobilAPP />
      <VideoCrads heading={heading2} button={true} cardData={cardData} />
    </div>);
}


export default MyCourse