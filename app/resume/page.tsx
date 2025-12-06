"use client";

const RESUME_PDF_URL = "/resume.pdf"; 

export default function Page() {
  return (
    <main className="min-h-screen">
      {/* <div className="mx-auto max-w-6xl grid grid-cols-12 gap-6 px-4 py-10"> */}
        

        <div className="col-span-12 md:col-span-6 lg:col-span-6">
          <div className="bg-slate-900 border border-slate-800 rounded-xl p-4 mb-4">
            <h2 className="text-xl font-bold">Resume</h2>
            <p className="text-sm text-slate-400">
              My resume (hosted on this server). You can open or download the PDF below.
            </p>
            <div className="mt-2">
              <a
                href={RESUME_PDF_URL}
                target="_blank"
                rel="noreferrer"
                className="text-sm text-slate-300 hover:underline"
              >
                Open resume PDF
              </a>
            </div>
          </div>

          <div className="bg-slate-900 border border-slate-800 rounded-xl p-4">
            <div className="h-[72vh] md:h-[80vh] w-full overflow-hidden rounded">
              {/* Embed the PDF. If the browser can't render it, show a fallback with links.
                  Ensure you place the file at: projectRoot/public/resume.pdf */}
              <object
                data={RESUME_PDF_URL}
                type="application/pdf"
                className="w-full h-full border-0"
              >
                {/* Some browsers (esp. mobile) do not render embedded PDFs. Provide a direct fallback. */}
                <div className="p-4">
                  <p className="text-sm text-slate-400">
                    This browser doesn't support embedded PDFs. You can download or open the PDF directly.
                  </p>
                  <div className="mt-2">
                    <a
                      href={RESUME_PDF_URL}
                      download
                      target="_blank"
                      rel="noreferrer"
                      className="text-sm text-slate-300 hover:underline"
                    >
                      Download PDF
                    </a>
                  </div>
                </div>
              </object>
            </div>

            <div className="mt-3 text-sm text-slate-400">
              If the document does not load above, it may be blocked from embedding (or not found). You can still open it here:
              <div>
                <a href={RESUME_PDF_URL} target="_blank" rel="noreferrer" className="text-slate-300 hover:underline">
                  Open resume PDF
                </a>
              </div>
            </div>
          </div>
        </div>

        
      {/* </div> */}
    </main>
  );
}
