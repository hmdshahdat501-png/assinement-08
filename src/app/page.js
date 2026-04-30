import Image from "next/image";
import bannerimage from '../../public/ChatGPT Image Apr 29, 2026, 10_12_01 PM.png'
export default function Home() {
  return (
    <div>
    <div>
      <Image className="mx-auto container h-120 rounded-b-md border shadow" src={bannerimage} height={10} width={15000} alt="bnnerimage"></Image>
    </div>
    </div>
  );
}
