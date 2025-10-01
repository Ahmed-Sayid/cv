import Image from "next/image";

export default function Hero() {
  return (
    <div className="flex flex-col items-center justify-center h-120 pt-20 mt-6 bg-[#FFEAEA] text-[#C5B0CD]">
      <Image
        src="/me-ahmed.jpg"
        alt="Profilebild"
        width={150}
        height={150}
        className="rounded-full shadow-lg"
      />
      <span className="text-xl text-shadow-blue-400 font-bold m-(-1)">
        Ahmed Sayid
      </span>
      <div className="text-center mt-6">
        <p className="text-red-600 mb-2 font-bold">
          <span className="text-xl font-bold text-black">Elevassistent </span>
          <br />
          & <br />
          <span className="text-xl font-bold text-black">
            Front-end Developer
          </span>
          <br />
          <span className="text-sm text-blue-700">
            (HTML | CSS| JScript| Typescript | React |Next.js )
          </span>
        </p>
      </div>
    </div>
  );
}
