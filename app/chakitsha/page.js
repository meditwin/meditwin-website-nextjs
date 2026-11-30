import ChakitshaBanner from "../../components/ChakitshaBanner/page";
import ChakitshaAbout from "../../components/ChakitshaAbout/page";

export const metadata = {
  title: "Chakitsha",
  description: "Chakitsha Clinic + Cafe in Newtown: tea, snacks and more.",
};

export default function ChakitshaPage() {
  return (
    <main>
      <ChakitshaBanner />
      <ChakitshaAbout />
    </main>
  );
}
