import Image from "next/image";
import Link from "next/link";
import { ChevronLeftCircle, CloseIcon } from "@/assets/icons";
import { cn } from "@/lib/utils";

// import LOGO from "@/assets/logo.svg";

interface SidebarHeaderProps {
  isCollapsed?: boolean;
  toggleCollapse?: () => void;
  onClose?: () => void;
  userRole?: "master" | "seller";
}

export function SidebarHeader({
  isCollapsed,
  toggleCollapse,
  onClose,
  userRole,
}: SidebarHeaderProps) {
  return (
    <div className="p-4 flex items-center relative gap-2 shrink-0 h-17.5">
      <Link
        href="/"
        className={`transition-opacity duration-300 ${isCollapsed ? "opacity-0 invisible w-0" : "opacity-100 visible"}`}
      >
        <Image
          src={"/logo.svg"}
          alt="Logo"
          width={114}
          height={37}
          className="w-full h-full"
        />
      </Link>

      {/* Logo Icon for Collapsed State */}
      <Link
        href="/"
        className={`absolute left-1/2 -translate-x-1/2 transition-opacity duration-300 flex justify-center items-center ${
          isCollapsed ? "opacity-100 visible" : "opacity-0 invisible"
        }`}
      >
        <Image
          src={"/logo-icon.svg"}
          alt="Logo"
          width={32}
          height={32}
          className={`w-full h-full`}
        />
      </Link>

      <button
        type="button"
        onClick={toggleCollapse}
        className={cn(
          `hidden xl:inline-flex size-10 absolute -right-5 top-1/2 -translate-y-1/2 rounded-full justify-center items-center shadow-md z-50 transition-transform duration-300 bg-white text-light-secondary-text hover:text-light-primary-text`,
          isCollapsed ? "rotate-180" : "",
        )}
      >
        <ChevronLeftCircle className="size-6" />
      </button>

      {/* Mobile Close Button */}
      <button
        type="button"
        onClick={onClose}
        className={`xl:hidden absolute right-4 top-1/2 -translate-y-1/2 p-1 rounded-md  text-gray-600 hover:bg-gray-100 `}
      >
        <CloseIcon className="size-6" />
      </button>
    </div>
  );
}
