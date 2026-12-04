import Foreningen from "@/components/Foreningen";
import kittens from "@/dyrevelfaerdResource/header/kittens.jpg"

export default function Home() {
  return (
    <>
      <Foreningen headline="Foreningen for Dyrevelfærd" paragraph="Vi specialiserer os i dyrevelfærd" image={kittens} />
    </>
  );
}
