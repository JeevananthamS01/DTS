"use client";

import { useEffect, useRef } from "react";
import { officeCabins } from "@/lib/cinematicOffice";
import { mountOffice } from "./OfficeScene";

type OfficeCanvasProps = {
  choice: number | null; // 0-3 cabin, 4 logo wall, null corridor
  progress: () => number;
  onInside: (inside: boolean) => void;
  onCabin: (index: number | null) => void;
  onCaption: (text: string) => void;
  onOpen: (index: number) => void;
};

export function OfficeCanvas(props: OfficeCanvasProps) {
  const hostRef = useRef<HTMLDivElement>(null);
  const officeRef = useRef<ReturnType<typeof mountOffice> | null>(null);
  const propsRef = useRef(props);

  useEffect(() => {
    propsRef.current = props;
  });

  useEffect(() => {
    const host = hostRef.current;
    if (!host) return;

    const office = mountOffice(host, {
      names: officeCabins.map((cabin) => cabin.title),
      logoSrc: "/dts-logo.webp",
      progress: () => propsRef.current.progress(),
      onInside: (inside) => propsRef.current.onInside(inside),
      onCabin: (index) => propsRef.current.onCabin(index),
      onCaption: (text) => propsRef.current.onCaption(text),
      onOpen: (index) => propsRef.current.onOpen(index),
    });
    officeRef.current = office;

    return () => {
      office.destroy();
      officeRef.current = null;
    };
  }, []);

  useEffect(() => {
    officeRef.current?.go(props.choice);
  }, [props.choice]);

  return <div ref={hostRef} className="absolute inset-0 overflow-hidden" />;
}