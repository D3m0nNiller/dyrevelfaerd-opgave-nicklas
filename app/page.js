import DyrINoed from "@/components/DyrINoed";
import Foreningen from "@/components/Foreningen";
import InformationBlocks from "@/components/InformationBlocks";
import Nyhedsbrev from "@/components/Nyhedsbrev";
import hjaelpDyr from "@/dyrevelfaerdResource/help/save.jpg"


export default function Home() {
  return (
    <>
      <Foreningen imgAlt="Kittens" />
      <InformationBlocks />
      <Nyhedsbrev headline="Tilmeld dig vores nyhedsbrev" paragraph="Få inspiration og nyheder om dyrevelfærd og vores arbejde, direkte i din indbakke" firstInput="Navn" secondInput="Email" button="Tilmeld" />
      <DyrINoed headline="Står du med et dyr i nød?" paragraph="Ring til Dyrenes Vagtcentral på 1812 og få råd og hjælp og håndtering af dyr." image={hjaelpDyr} imageAlt="Hjælpene hånd til et dyr i nød" />
    </>
  );
}