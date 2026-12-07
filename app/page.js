import DyrINoed from "@/components/DyrINoed";
import Foreningen from "@/components/Foreningen";
import InformationBlocks from "@/components/InformationBlocks";
import Nyhedsbrev from "@/components/Nyhedsbrev";
import kittens from "@/dyrevelfaerdResource/header/kittens.jpg"
import hjaelpDyr from "@/dyrevelfaerdResource/help/save.jpg"
import "../components/components.scss"

const informationArray = [
  {
    header: "Om os",

    paragaph: "Vi kæmper for at nedbringe antallet af dyr i nød og sikre, at  alle nødstedte dyr får den rette hjælp. vi arbejder med et landsdækkende netværk af frivillige, internater og plejestationer, der hver dag hjælper dyr.",
  }, {
    header: "Dyr & Mennesker",

    paragaph: "Dyr er en vigtig del af vores liv og samfundet og styrker deres unikke værdi for mennesker. Dyr skaber tryghed, styrker sociale relationer og øger vores livskvalitet.",

    paragaph2: "Med dyr følger ansvar, derfor arbejder vi proaktivt med oplysning om ansvarligt ejerskab, så hverken dyr eller mennesker kommer i klemme i dagligdagen. Bag hver eneste sag står en ulykkelig menneskeskæbne, som med den rette hjælp heldigvis næsten finde varige løsninger.",
  }, {
    header: "Mad & Forbrug",

    paragaph: "Vi kæmper for et mere naturligt fødevareforbrug og en bæredygtig produktion med fokus på kvalitet, omtanke og respekt for dyr og natur. Det er vores mål, at hele Danmarks fødevareproduktion bliver omlagt til enten frihold eller økologisk drift med forbedret dyrevelfærd.",

    paragaph2: "Dansk fødevareproduktion er drevet af et ensidigt fokus på vækst, økonomi og lave omkostninger. I dag ejes 99 % af landbruget af store virksomheder, hvor mange dyr holdes under industrilignende forhold. De lever under produktionsforhold – ikke levende væsener. Det betyder, at millioner af dyr i Danmark lever under stærkt kritisable forhold.",
  },
]

export default function Home() {
  return (
    <>
      <Foreningen headline="Foreningen for Dyrevelfærd" paragraph="Vi specialiserer os i dyrevelfærd" image={kittens} imgAlt="Kittens" />
      <InformationBlocks informationArray={informationArray} />
      <Nyhedsbrev headline="Tilmeld dig vores nyhedsbrev" paragraph="Få inspiration og nyheder om dyrevelfærd og vores arbejde, direkte i din indbakke" firstInput="Navn" secondInput="Email" button="Tilmeld" />
      <DyrINoed headline="Står du med et dyr i nød?" paragraph="Ring til Dyrenes Vagtcentral på 1812 og få råd og hjælp og håndtering af dyr." image={hjaelpDyr} imageAlt="Hjælpene hånd til et dyr i nød" />
    </>
  );
}