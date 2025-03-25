// import { Icons } from "@/components/common/icons";
import Link from "next/link";

export default function Header() {
  return (
    <header className="flex justify-between items-center py-4 px-6 bg-white shadow-sm">
      <div className="flex items-center">
        <Link href="/" className="flex items-center">
          <img
            src="/logo.svg"
            className="rounded"
            alt="Logo"
            width={40}
            height={40}
          />
          <span className="ml-2 text-xl font-semibold text-gray-800 ">
          InstaCard
          </span>
        </Link>
      </div>

      {/* <div className="flex items-center gap-3">
        <Link
          href="/social-card"
          className="text-md font-semibold text-gray-600"
        >
          助力内容高效传播
        </Link>
      </div> */}

      <div className="flex items-center gap-3">
        <Link
          href="https://liduos.com/"
          target="_blank"
          rel="noopener noreferrer"
        >
          <img src="morso.png" className="w-6 h-6" alt="Buy me a coffee" />
        </Link>

        {<Link
          href="https://liduos.com/alipay.png"
          target="_blank"
          rel="noopener noreferrer"
        >
          <img src="bmc-logo.svg" className="w-6 h-6" alt="Buy me a coffee" />
        </Link>}
      </div>
    </header>
  );
}
