export default function AIAssistantPage() {

  return (

    <div className="min-h-screen bg-white px-6 py-16">

      <div className="mx-auto max-w-6xl">

        <div className="grid items-center gap-12 md:grid-cols-2">

          <div>

            <p className="mb-3 text-sm font-semibold uppercase tracking-wide text-blue-600">

              AI Assistant

            </p>



            <h1 className="mb-6 text-4xl font-bold text-gray-900 md:text-5xl">

              AI-powered QA Assistant for Requirement Validation and Test Case Generation

            </h1>



            <p className="mb-8 text-lg leading-8 text-gray-600">

              Launch the QA Assistant to validate PBIs, generate structured test

              cases, support human review, and streamline Azure DevOps workflows.

            </p>



            <div className="mb-8 space-y-3 text-gray-700">

              <p>• Requirement Quality Gate</p>

              <p>• Azure DevOps test case generation</p>

              <p>• Human review and approval flow</p>

              <p>• Learning from approved examples</p>

              <p>• Optional RAG-based context support</p>

            </div>



            <div className="flex flex-wrap gap-4">

              <a

                href="https://quality-assistant.streamlit.app/"

                target="_blank"

                rel="noopener noreferrer"

                className="rounded-lg bg-blue-600 px-6 py-3 text-white transition hover:bg-blue-700"

              >

                Open AI Assistant

              </a>



              <a

                href="/product"

                className="rounded-lg border border-gray-300 px-6 py-3 text-gray-800 transition hover:bg-gray-100"

              >

                Learn More

              </a>

            </div>

          </div>



          <div className="rounded-2xl border border-gray-200 bg-gray-50 p-8 shadow-sm">

            <div className="flex h-[380px] items-center justify-center rounded-xl border border-dashed border-gray-300 bg-white text-center text-gray-500">

              <img
                src="/assistant.png"
                alt="QA AI Assistant"
                className="rounded-xl border shadow"
              />

            </div>

          </div>

        </div>

      </div>

    </div>

  );

}

