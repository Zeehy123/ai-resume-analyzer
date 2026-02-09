import { useEffect, useState } from "react";

export default function Navbar() {
  // const [dark, setDark] = useState(false);

  // useEffect(() => {
  //   document.documentElement.classList.toggle("dark", dark);
  // }, [dark]);
  return (
    <nav className="border-b border-slate-200 bg-white ">
      <div className="max-w-7xl max-auto px-6 py-4 flex justify-between items-center">
        <div className="font-semibold text-lg">ResumeAI</div>
        <div className="flex gap-6 text-sm text-slate-600">
          <a href="#">Features</a>
          <a href="#">Pricing</a>
          <a href="#">About</a>
        </div>
      </div>
    </nav>
  );
}
