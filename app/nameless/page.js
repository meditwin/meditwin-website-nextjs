import NamelessBanner from "../../components/NamelessBanner/page";
import NamelessAbout from "../../components/NamelessAbout/page";
import NamelessGallery from "../../components/NamelessGallery/page";

export const metadata = {
  title: "Nameless Art School",
  description: "Explore art and craft classes at Nameless Art School in Newtown.",
};

export default function NamelessPage() {
  return (
    <main>
      <NamelessBanner />
      <NamelessAbout />
      <NamelessGallery />
    </main>
  );
}
