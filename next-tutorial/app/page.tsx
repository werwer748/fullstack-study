import Image from "next/image";
import Link from "next/link";
import { Metadata } from "next";
import Counter from "@/app/components/counter";
import Counter2 from "@/app/components/counter2";

export const metadata: Metadata = {
  title: "Next.js Tutorial",
  description: "Next.js Tutorial 배우자!",
}

export default function Home() {
  return (
    <main>
      HOME
      <br />
      <br />
      <br />
      <br />
      <Link href={"/dashboard"}>Dashboard</Link>
      <br />
      <br />
      <br />
      <br />
      <Counter />
      <Counter2 />
    </main>
  );
}
