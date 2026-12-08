import DyrINoed from "@/components/DyrINoed";
import FetchData from "@/components/FetchComponent/FetchData";
import Foreningen from "@/components/Foreningen";
import InformationBlocks from "@/components/InformationBlocks";
import Nyhedsbrev from "@/components/Nyhedsbrev";

export default async function Home() {
  "use cache"
  const [abouts, foreningen, dyrINoed] =
    await Promise.all([
      FetchData("http://localhost:4000/api/v1/abouts"),
      FetchData("http://localhost:4000/api/v1/adoptsections/1"),
      FetchData("http://localhost:4000/api/v1/assets/12")
    ])
  console.log(dyrINoed);

  return (
    <>
      <Foreningen title={foreningen.title} content={foreningen.content} imgLink={foreningen.asset.url} imgAlt="Kittens" imgWidth={foreningen.asset.width} imgHeight={foreningen.asset.height} />

      <section className="information__">
        {abouts.map(about => (
          <InformationBlocks key={about.id} title={about.title} content={about.content} />
        ))}
      </section>

      <Nyhedsbrev headline="Tilmeld dig vores nyhedsbrev" paragraph="Få inspiration og nyheder om dyrevelfærd og vores arbejde, direkte i din indbakke" firstInput="Navn" secondInput="Email" button="Tilmeld" />

      <DyrINoed headline="Står du med et dyr i nød?" paragraph="Ring til Dyrenes Vagtcentral på 1812 og få råd og hjælp og håndtering af dyr." imageLink={dyrINoed.url} imageAlt="Hjælpene hånd til et dyr i nød" imageWidth={dyrINoed.width} imageHeight={dyrINoed.height} />
    </>
  );
}