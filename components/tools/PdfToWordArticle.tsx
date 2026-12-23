import PdfToWordDemo from './PdfToWordDemo';

/**
 * Long-form SEO article for the PDF to Word tool page (600+ words).
 * Written in plain English and kept in server HTML for search engines.
 */
const steps = [
  {
    title: 'Add your PDF',
    text: 'Click Choose Files or drag a PDF into the box. If the conversion server is enabled, the file uploads first with a progress bar. Then the full-screen editor opens with every page as a picture.',
  },
  {
    title: 'Pick and fix the pages',
    text: 'Tap a page to skip or include it, use the rotate buttons to turn a sideways page image, and switch on Reverse page order if you want the last page first.',
  },
  {
    title: 'Click Convert to Word',
    text: 'The text layer is copied page by page. Pages that are only a scan go through OCR, which reads the text inside the page image right in your browser.',
  },
  {
    title: 'Download the Word file',
    text: 'Save the editable file and open it in Microsoft Word, Google Docs, WPS or LibreOffice. Change the text, fix a spelling or add your own paragraphs.',
  },
];

const reasons = [
  {
    title: 'Editable text, not a photo',
    text: 'Real PDFs keep their text as text. You can click inside the Word file, rewrite a line, change the font and copy paragraphs into another document.',
  },
  {
    title: 'OCR for scanned pages',
    text: 'Scanned papers and phone photos inside a PDF have no text layer. OCR reads those page images so you still get words you can edit instead of an error.',
  },
  {
    title: 'Page-by-page control',
    text: 'See every page before you convert. Skip a blank page, rotate a sideways scan and cover only the pages you need in the Word file.',
  },
  {
    title: 'Free on phone and computer',
    text: 'Use it in Chrome, Safari, Edge or Firefox on Android, iPhone, iPad or desktop. There is no app to install, no account and no watermark.',
  },
];

export default function PdfToWordArticle() {
  return (
    <div className="merge-article">
      <section className="guide-demo" aria-labelledby="word-demo-title">
        <div className="guide-demo-copy">
          <h2 id="word-demo-title">See how it works</h2>
          <p>
            A scanned PDF goes in, OCR reads the page, and an editable Word file comes out. This is
            the same flow you get in the editor above.
          </p>
          <ol className="demo-steps">
            <li>
              <span className="n">1</span>
              <div>
                <strong>Add your PDF</strong>
                <p>Pick a PDF file. The editor opens with a picture of every page.</p>
              </div>
            </li>
            <li>
              <span className="n">2</span>
              <div>
                <strong>Pick and rotate pages</strong>
                <p>Skip pages you do not need and turn sideways page images upright.</p>
              </div>
            </li>
            <li>
              <span className="n">3</span>
              <div>
                <strong>Convert and download</strong>
                <p>Text pages are copied, scan pages use OCR, then the Word file is ready.</p>
              </div>
            </li>
          </ol>
        </div>

        <div className="guide-demo-stage">
          <PdfToWordDemo />
        </div>
      </section>

      <div className="guide-sections">
        <article className="guide-block" aria-labelledby="word-article-title">
          <h2 id="word-article-title">How to convert PDF to Word online for free</h2>
          <p className="guide-block-intro">
            A PDF is made to look the same on every device, so it is hard to change. When you need to
            edit a quotation, update a resume or fix a sentence in a report, a Word file is much
            easier to work with. PDF to Word on MultiWork turns the text of your PDF into an editable
            Word document in a few seconds. You can pick the pages you need, rotate a sideways page
            and even read scanned pages with OCR. There is no sign-up, no watermark and no daily
            limit. Open the result in Microsoft Word, Google Docs, WPS Office or LibreOffice and
            start typing.
          </p>
        </article>

        <article className="guide-block" aria-labelledby="word-steps-title">
          <h2 id="word-steps-title">Convert PDF to Word in four simple steps</h2>
          <ol className="howto-grid">
            {steps.map((step, index) => (
              <li key={step.title} className="howto-card">
                <span className="howto-num">{String(index + 1).padStart(2, '0')}</span>
                <h3>{step.title}</h3>
                <p>{step.text}</p>
              </li>
            ))}
          </ol>
        </article>

        <article className="guide-block" aria-labelledby="word-what-title">
          <h2 id="word-what-title">What happens when a PDF becomes a Word file?</h2>
          <p>
            A PDF stores text, fonts and images in fixed positions on each page. When you convert it
            to Word, the tool reads the text page by page and writes it into a new document as
            normal paragraphs. Each selected page becomes its own part of the Word file, so the
            reading order stays the same. Text that you can select in the PDF stays editable in
            Word. Headings, sentences and line breaks are kept in order, and you can change any
            word after the file is saved. Images and fancy layout in a PDF do not always copy
            across as editable shapes, because Word and PDF treat layout in different ways. The
            words, which are the part most people want to edit, come through cleanly.
          </p>
        </article>

        <article className="guide-block" aria-labelledby="word-ocr-title">
          <h2 id="word-ocr-title">Scanned PDFs and OCR</h2>
          <p>
            Many PDFs are just pictures of paper: a scanner or phone camera saves each page as an
            image, so there is no text to select. The tool spots these pages and runs OCR (optical
            character recognition) on the page image. OCR looks at the shapes in the picture and
            turns them into words you can edit. It runs in your browser for English pages, so the
            scan does not need to leave your device. OCR takes a few seconds per page, so a long
            scanned document will show a progress bar while it works. Clear, straight scans read
            best. If a page is sideways, use the rotate buttons before you convert so the lines run
            left to right.
          </p>
        </article>

        <article className="guide-block" aria-labelledby="word-why-title">
          <h2 id="word-why-title">Why use MultiWork PDF to Word</h2>
          <div className="why-grid">
            {reasons.map((item) => (
              <div key={item.title} className="why-card">
                <h3>{item.title}</h3>
                <p>{item.text}</p>
              </div>
            ))}
          </div>
        </article>

        <article className="guide-block" aria-labelledby="word-tips-title">
          <h2 id="word-tips-title">Tips for a clean Word file</h2>
          <ul className="merge-tips-list">
            <li>
              <strong>Convert only the pages you need.</strong> Skipping a cover page or an annexure
              keeps the Word file short and easy to edit.
            </li>
            <li>
              <strong>Rotate sideways pages first.</strong> OCR reads horizontal lines best, so turn
              a tilted scan upright before you click Convert.
            </li>
            <li>
              <strong>Keep the tab open.</strong> OCR and large PDFs take a few seconds. Leaving the
              tab in front lets the browser finish the job.
            </li>
            <li>
              <strong>Check numbers and names.</strong> OCR is good with clean text, but always read
              prices, dates and spelling once in Word before you send the file.
            </li>
            <li>
              <strong>Save as .docx in Word.</strong> After downloading the Word file, use Save As in
              Word or Google Docs to keep a modern .docx copy.
            </li>
          </ul>
        </article>

        <article className="guide-block" aria-labelledby="word-who-title">
          <h2 id="word-who-title">Who needs a PDF to Word converter?</h2>
          <p>
            Students retype notes from a PDF textbook or edit a question paper before submitting it.
            Office teams update old invoices, contracts and reports that only came as PDF. Sellers
            fix the text of a catalogue or a price list. Job seekers edit an old resume that was
            saved as a PDF. People at home need to change a bank form or a letter from a scan.
            Instead of retyping a whole page, convert the PDF to Word, open the file and make the
            small change you need.
          </p>
        </article>

        <article className="guide-block" aria-labelledby="word-safe-title">
          <h2 id="word-safe-title">Is it safe to convert PDF to Word online?</h2>
          <p>
            With MultiWork, the text is read and the Word file is built inside your browser. OCR also
            runs on your own device, and the language data comes from this site, not from an outside
            service. Nothing is uploaded or stored when the tool runs in browser mode. If the
            conversion server is turned on, the PDF is uploaded only for the job, kept in memory for
            a short time and deleted right after the Word file is sent back. That makes the tool a
            good choice for contracts, resumes, medical letters and other private documents.
          </p>
        </article>
      </div>
    </div>
  );
}
