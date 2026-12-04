import Link from "next/link";
import { ChevronRight } from "lucide-react";

const Breadcrumb = () => {
  return (
    <div className="flex items-center gap-2 text-sm text-white/90">

      <Link
        href="/"
        className="hover:text-white"
      >
        Home
      </Link>

      <ChevronRight size={14} />

      <span className="font-medium text-white">
        Contact Us
      </span>

    </div>
  );
};

export default Breadcrumb;