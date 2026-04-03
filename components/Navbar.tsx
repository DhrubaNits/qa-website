import Link from "next/link";



export default function Navbar() {

  return (

    <nav className="w-full border-b border-gray-200 bg-white">

      <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">

        <div className="text-xl font-bold text-gray-900">

          QA AI Portal

        </div>



        <div className="flex gap-6 text-sm font-medium text-gray-700">

          <Link href="/">Home</Link>

          <Link href="/product">Product</Link>

          <Link href="/services">Services</Link>

          <Link href="/ai-assistant">AI Assistant</Link>

        </div>

      </div>

    </nav>

  );

}