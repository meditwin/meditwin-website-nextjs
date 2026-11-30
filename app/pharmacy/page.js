import PharmacyBanner from "../../components/PharmacyBanner/page";
import PharmacyAbout from "../../components/PharmacyAbout/page";
import PharmacyFeatures from "../../components/PharmacyFeatures/page";

export const metadata = {
  title: "Pharmacy",
  description: "Visit the in-house pharmacy at Care-n-Cure Clinic in Newtown.",
};

export default function PharmacyPage() {
  return (
    <main>
      <PharmacyBanner />
      <PharmacyAbout />
      <PharmacyFeatures />
    </main>
  );
}
