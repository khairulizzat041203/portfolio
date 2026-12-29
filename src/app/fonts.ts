import { Anybody, Martian_Mono, Schibsted_Grotesk } from "next/font/google";

export const display = Anybody({
  subsets: ["latin"],
  axes: ["wdth"],
  variable: "--font-anybody",
});

export const text = Schibsted_Grotesk({
  subsets: ["latin"],
  variable: "--font-schibsted",
});

export const mono = Martian_Mono({
  subsets: ["latin"],
  axes: ["wdth"],
  variable: "--font-martian",
});
