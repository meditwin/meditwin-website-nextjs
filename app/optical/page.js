import OpticalBanner from "../../components/OpticalBanner/page";
import OpticalServices from "../../components/OpticalServices/page";

export const metadata = {
  title: "Optical",
  description: "Explore glasses, lenses and optical care at Care-n-Cure Clinic in Newtown.",
};

export default function OpticalPage() {
  return (
    <main>
      <OpticalBanner />
      <OpticalServices />
    </main>
  );
}
