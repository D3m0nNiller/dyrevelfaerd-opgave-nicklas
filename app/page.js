import DyrINoed from "@/components/homePage/DyrINoed";
import Foreningen from "@/components/homePage/Foreningen";
import InformationBlocks from "@/components/homePage/InformationBlocks";
import Nyhedsbrev from "@/components/homePage/Nyhedsbrev";


export default function Home() {
  return (
    <>
      <Foreningen imgAlt="Kittens" />
      <InformationBlocks />
      <Nyhedsbrev headline="Tilmeld dig vores nyhedsbrev" paragraph="Få inspiration og nyheder om dyrevelfærd og vores arbejde, direkte i din indbakke" firstInput="Navn" secondInput="Email" button="Tilmeld" />
      <DyrINoed headline="Står du med et dyr i nød?" paragraph="Ring til Dyrenes Vagtcentral på 1812 og få råd og hjælp og håndtering af dyr." imageAlt="Hjælpene hånd til et dyr i nød" />
    </>
  );
}