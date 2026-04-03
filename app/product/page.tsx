export default function ProductPage() {

  return (

    <div className="min-h-screen bg-white px-6 py-16">

      <div className="mx-auto max-w-6xl">

        <div className="mb-16 max-w-4xl">

          <p className="mb-3 text-sm font-semibold uppercase tracking-wide text-blue-600">

            Product

          </p>

          <h1 className="mb-6 text-4xl font-bold text-gray-900 md:text-5xl">

            QA AI Assistant for Requirement Validation and Test Case Generation

          </h1>

          <p className="text-lg leading-8 text-gray-600">

            A smart QA platform designed to help teams validate requirements,

            generate standardized test cases, improve traceability, and

            accelerate Azure DevOps-based testing workflows.

          </p>

        </div>



        <div className="mb-16 grid gap-8 md:grid-cols-2">

          <div className="rounded-2xl border border-gray-200 bg-gray-50 p-8">

            <h2 className="mb-4 text-2xl font-semibold text-gray-900">

              What the product does

            </h2>

            <ul className="space-y-3 text-gray-700">

              <li>• Validates requirement quality before testing starts</li>

              <li>• Generates high-quality test cases from PBIs</li>

              <li>• Supports human review and approval workflow</li>

              <li>• Learns from approved test cases for better consistency</li>

              <li>• Pushes test cases and QA tasks into Azure DevOps</li>

            </ul>

          </div>



          <div className="rounded-2xl border border-gray-200 bg-gray-50 p-8">

            <h2 className="mb-4 text-2xl font-semibold text-gray-900">

              Why it matters

            </h2>

            <ul className="space-y-3 text-gray-700">

              <li>• Reduces manual test design effort</li>

              <li>• Improves test case consistency across teams</li>

              <li>• Strengthens requirement quality early in the cycle</li>

              <li>• Supports traceability from requirement to execution</li>

              <li>• Helps QA teams move faster with confidence</li>

            </ul>

          </div>

        </div>



        <div className="mb-16">

          <h2 className="mb-8 text-3xl font-bold text-gray-900">

            Core Features

          </h2>



          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">

            <div className="rounded-xl border border-gray-200 p-6 shadow-sm">

              <h3 className="mb-3 text-xl font-semibold text-gray-900">

                Requirement Quality Gate

              </h3>

              <p className="text-gray-600">

                Check whether requirements are test-ready by validating clarity,

                completeness, ambiguity, and missing edge cases.

              </p>

            </div>



            <div className="rounded-xl border border-gray-200 p-6 shadow-sm">

              <h3 className="mb-3 text-xl font-semibold text-gray-900">

                AI Test Case Generation

              </h3>

              <p className="text-gray-600">

                Convert PBIs into structured and reusable test cases with

                consistent formatting and expected results.

              </p>

            </div>



            <div className="rounded-xl border border-gray-200 p-6 shadow-sm">

              <h3 className="mb-3 text-xl font-semibold text-gray-900">

                Human Review Loop

              </h3>

              <p className="text-gray-600">

                Keep human control in the process by reviewing, editing, and

                approving generated test cases before final use.

              </p>

            </div>



            <div className="rounded-xl border border-gray-200 p-6 shadow-sm">

              <h3 className="mb-3 text-xl font-semibold text-gray-900">

                Learning from Approvals

              </h3>

              <p className="text-gray-600">

                Reuse approved test cases as examples so future outputs become

                more stable and aligned with team standards.

              </p>

            </div>



            <div className="rounded-xl border border-gray-200 p-6 shadow-sm">

              <h3 className="mb-3 text-xl font-semibold text-gray-900">

                Azure DevOps Integration

              </h3>

              <p className="text-gray-600">

                Fetch PBIs, create test cases, add comments, and generate QA

                tasks directly in Azure DevOps.

              </p>

            </div>



            <div className="rounded-xl border border-gray-200 p-6 shadow-sm">

              <h3 className="mb-3 text-xl font-semibold text-gray-900">

                Optional RAG Support

              </h3>

              <p className="text-gray-600">

                Ground test generation with project documents like BRD, SRS, and

                specs for better domain-aware outputs.

              </p>

            </div>

          </div>

        </div>



        <div className="rounded-2xl bg-blue-600 p-10 text-white">

          <h2 className="mb-4 text-3xl font-bold">

            Built for modern QA teams

          </h2>

          <p className="mb-6 max-w-3xl text-lg text-blue-100">

            Designed for teams that want to improve quality engineering with AI,

            standardize testing practices, and accelerate delivery without

            losing human oversight.

          </p>

          <a

            href="/ai-assistant"

            className="inline-block rounded-lg bg-white px-6 py-3 font-medium text-blue-700 transition hover:bg-blue-50"

          >

            Explore AI Assistant

          </a>

        </div>

      </div>

    </div>

  );

}