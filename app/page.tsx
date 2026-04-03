import Link from "next/link";
export default function Home() {

  return (

    <div className="min-h-screen bg-gradient-to-b from-white to-gray-50">

      <section className="mx-auto max-w-7xl px-6 py-20">

        <div className="max-w-4xl">

          <p className="mb-4 text-sm font-semibold uppercase tracking-wide text-blue-600">

            AI-Powered QA Platform

          </p>



          <h1 className="mb-6 text-5xl font-bold leading-tight text-gray-900">

            Transforming QA with AI-driven Requirement Validation and Test Case Generation

          </h1>



          <p className="mb-8 text-lg leading-8 text-gray-600">

            A modern QA product and services platform designed to help teams

            validate requirements, generate high-quality test cases, improve

            traceability, and streamline Azure DevOps workflows.

          </p>



          <div className="flex flex-wrap gap-4">

            <Link

              href="/ai-assistant"

              className="rounded-lg bg-blue-600 px-6 py-3 text-white transition hover:bg-blue-700"

            >

              Launch AI Assistant

            </Link>



            <Link

              href="/services"

              className="rounded-lg border border-gray-300 px-6 py-3 text-gray-800 transition hover:bg-gray-100"

            >

              Explore Services

            </Link>

          </div>

        </div>

      </section>



      <section className="mx-auto grid max-w-7xl gap-6 px-6 pb-20 md:grid-cols-3">

        <div className="rounded-2xl border border-gray-200 bg-white p-6 shadow-sm">

          <h2 className="mb-3 text-xl font-semibold text-gray-900">

            Requirement Quality Gate

          </h2>

          <p className="text-gray-600">

            Validate PBIs before testing begins by checking requirement clarity,

            completeness, ambiguity, and QA readiness.

          </p>

        </div>



        <div className="rounded-2xl border border-gray-200 bg-white p-6 shadow-sm">

          <h2 className="mb-3 text-xl font-semibold text-gray-900">

            Test Case Generation

          </h2>

          <p className="text-gray-600">

            Generate structured, reusable, and high-quality Azure DevOps test

            cases aligned with team standards and business workflows.

          </p>

        </div>



        <div className="rounded-2xl border border-gray-200 bg-white p-6 shadow-sm">

          <h2 className="mb-3 text-xl font-semibold text-gray-900">

            Human Review + Learning

          </h2>

          <p className="text-gray-600">

            Keep human-in-the-loop review while allowing the assistant to learn

            from approved examples for more stable and consistent output.

          </p>

        </div>

      </section>

    </div>

  );

}