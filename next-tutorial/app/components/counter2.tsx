'use client';

import { useAtom, useAtomValue } from "jotai";
import { countAtom } from "@/app/config/atoms";

export default function Counter2() {
  const count = useAtomValue(countAtom);
  
  return(
    <div
      className={"bg-purple-200 hover:bg-purple-700 text-white font-bold py-2 px-4 rounded"}
    >
      Count 값: {count}
    </div>
  )
}