"use client";
import { Button } from "@/components/ui/button";
import Link from "next/link";

export default function Navbar() {
  return (
    <nav className="fixed top-0 left-0 w-full bg-violet-50 text-[#154D71] shadow-md z-50 p-2">
      <div className="max-w-6xl mx-auto flex justify-between items-center p-2">
        <h1 className="text-2xl text-[#EA2264] font-extrabold">My CV</h1>
        <ul className="flex gap-6 font-bold text-blue-600">
          <li>
            <Button>
              <Link href="#hem">Hem</Link>
            </Button>
          </li>
          <li>
            <Button>
              <Link href="#about">Om Mig</Link>
            </Button>
          </li>
          <li>
            <Button>
              <Link href="#education">Utbildning</Link>
            </Button>
          </li>
          <li>
            <Button>
              <Link href="#experience">Arbetsliv</Link>
            </Button>
          </li>
          <li>
            <Button>
              <Link href="#footer">information</Link>
            </Button>
          </li>
        </ul>
      </div>
      
    </nav>
  );
}
