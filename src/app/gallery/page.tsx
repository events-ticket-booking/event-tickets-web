import type { Metadata } from "next";
import { Gallery } from "./Gallery";

export const metadata: Metadata = { title: "UI components" };

export default function GalleryPage() {
  return <Gallery />;
}
