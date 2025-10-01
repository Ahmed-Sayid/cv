export default function About() {
  return (
    <div className="max-w-4xl mx-auto py-5 px-4">
      <h2 className="text-xl text-amber-700 font-extrabold mb-4">Om mig</h2>
      <p className="text-white-400 leading-relaxed text-xl space-y-1.5">
        Är en duktig pedagog med ett brinnande intresse av att utveckla unga
        människor både vad gäller kunskaper och samhällsengagemang. Mina styrkor
        är språk, matematik och data. Som person är jag nyfiken och vill
        ständigt lära mig nytt. Mitt tålamod och engagemang är viktiga redskap
        när jag arbetar med andra människor. Har förmågan att locka människor
        till att vilja lära sig.<br/> Jag är också en passionerad utvecklare med
        intresse för moderna teknologier såsom React, Next.js och Tailwind CSS.
        Jag gillar att bygga snygga, användarvänga appkationer och att lösa
        problem med kod.
      </p>
      <h3 className="text-2xl font-extrabold text-slate-700 underline m-4">
        Styrkor :
      </h3>
      <div className="space-y-2">
        <h3 className="text-xl font-bold text-red-800">Datorkunskaper:</h3>
        <p className="ml-5">
          MS-DOS, alla Windows versioner (från XP – Windows 11)
          <br /> MS-Office <br />
          E-mails (Hotmail, Outlook, Gmail, etc) <br /> Internet och Comptia A+
        </p>
        <h3 className="text-xl font-bold text-red-800 ">Språkkunskaper:</h3>
        <p className="ml-5">
          <span className="text-l font-bold">Somaliska : </span>modersmål,
          flytande i tal
          <br />
          <span className="text-l font-bold">Arabiska : </span> goda kunskaper i
          tal, måttgt i skrift <br />
          <span className="text-l font-bold">Svenska  :</span> goda kunskaper i
          tal och skrift
          <br />
          <span className="text-l font-bold">engliska : </span>goda kunskaper i
          tal och skrift
          <br />
        </p>
      </div>

      <hr className="mt-6" />
    </div>
  );
}
