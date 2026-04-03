import type { Metadata } from "next";

import "./globals.css";

import Navbar from "@/components/Navbar";



export const metadata: Metadata = {

  title: "IKS Health | Select Medical - QA Website",

  description: "AI-powered QA acceleration for requirement validation, test case generation, and Azure DevOps workflow support.",

};



export default function RootLayout({

  children,

}: Readonly<{

  children: React.ReactNode;

}>) {

  return (

    <html lang="en">

      <body className="bg-white text-gray-900">

        <Navbar />

        <main>{children}</main>

      </body>

    </html>

  );

}

