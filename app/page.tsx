import { ScratchToReveal } from "@/components/magicui/scratch-to-reveal";
import Image from "next/image";
import sorryImage from "./sorry.jpg";

export default function Home() {
  return (
    <div className="flex h-screen justify-center items-center flex-col ">
      <ScratchToReveal
        width={300}
        height={500}
        minScratchPercentage={50}
        className="flex justify-center items-center text-center"
      >
        {/* Container for image + text */}
        <div className="flex flex-col items-center w-[250px] font-bold ">
          <Image
            src={sorryImage}
            alt="Hidden reward"
            width={250}
            height={250}
            className="rounded-lg object-cover"
          />

          <p className="mt-4 text-center text-sm text-gray-800">
            hey POOKIE❤️🧸🦋 <br />
            I’m sorry about your leg pain. Wishing you a speedy recovery 💙
          </p>

          {/* Signature */}
          <p className="mt-3 w-full text-right italic text-sm text-gray-600">
            – your lovely Chukwuka
          </p>
        </div>
      </ScratchToReveal>
      scratch to reveal
    </div>
  );
}
