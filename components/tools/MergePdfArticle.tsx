import MergePdfDemo from './MergePdfDemo';

/**
 * Long-form SEO article for the Merge PDF tool page.
 * Written in plain English and kept in server HTML for search engines.
 */
const steps = [
  {
    title: 'Add your PDF files',
    text: 'Click Choose Files or drag two or more PDFs into the box. The full-screen editor opens at once and starts preparing page previews in the background.',
  },
  {
    title: 'Set the merge order',
    text: 'Drag file cards into the order you want, or select a card and use Move earlier, Move later or Delete selected. You can also sort the list by file name.',
  },
  {
    title: 'Check the live page preview',
    text: 'Open Live PDF pages to see every page in the exact order it will appear, or tap any page to open the large preview. Changes show up right away.',
  },
  {
    title: 'Merge and download',
    text: 'Click Merge. All pages are copied into one new PDF, and you download it as a single file named after the first document.',
  },
];

const reasons = [
  {
    title: 'Your files never leave your device',
    text: 'The PDFs are read and joined inside your browser. Nothing goes to a server, so there is no upload wait and no copy left behind.',
  },
  {
    title: 'Live preview of the final PDF',
    text: 'Every page shows up as a picture in the exact merge order. You can change the order and watch the pages move before you click Merge.',
  },
  {
    title: 'Original quality is kept',
    text: 'Pages are copied as they are. Text stays sharp, images stay clear, and each page keeps its own size and orientation.',
  },
  {
    title: 'Works on phone and computer',
    text: 'Use it in Chrome, Safari, Edge or Firefox on Android, iPhone, iPad or desktop. There is no app to install and no account to create.',
  },
];

export default function MergePdfArticle() {
  return (
    <div className="merge-article">
      <section className="guide-demo" aria-labelledby="merge-demo-title">
        <div className="guide-demo-copy">
          <h2 id="merge-demo-title">See how it works</h2>
          <p>
            Three PDFs go in, one file comes out. This is the same flow you get in the editor above.
          </p>
          <ol className="demo-steps">
            <li>
              <span className="n">1</span>
              <div>
                <strong>Add PDFs</strong>
                <p>Pick two or more PDF files from your phone or computer.</p>
              </div>
            </li>
            <li>
              <span className="n">2</span>
              <div>
                <strong>Set the merge order</strong>
                <p>Drag cards, or use Move earlier and Move later.</p>
              </div>
            </li>
            <li>
              <span className="n">3</span>
              <div>
                <strong>Click Merge PDF</strong>
                <p>Check the live page preview, then merge and download.</p>
              </div>
            </li>
          </ol>
        </div>

        <div className="guide-demo-stage">
          <MergePdfDemo />
        </div>
      </section>

      <div className="guide-sections">
      <article className="guide-block" aria-labelledby="merge-article-title">
        <h2 id="merge-article-title">How to merge PDF files online for free</h2>
        <p className="guide-block-intro">
          Merging PDF files means joining two or more documents into one single PDF, page after
          page. You may have a report split into chapters, invoices saved one by one, or scanned
          forms that belong together. Instead of sending five separate files, you can combine them
          into one neat document that is easy to print, email or upload anywhere. MultiWork lets
          you do this free in your browser, with no sign-up and no watermark. Your files stay on
          your phone or computer the whole time.
        </p>
      </article>

      <article className="guide-block" aria-labelledby="merge-steps-title">
        <h2 id="merge-steps-title">Merge PDF in four simple steps</h2>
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

      <article className="guide-block" aria-labelledby="merge-what-title">
        <h2 id="merge-what-title">What happens when you combine PDF files?</h2>
        <p>
          A PDF file is a list of pages with their own drawings, fonts and images. When you merge
          two PDFs, the tool opens each file, copies its pages in order and adds them to a new
          document. The result is one PDF where the last page of the first file is followed
          directly by the first page of the next file. Because the pages are copied and not
          re-drawn, nothing is re-compressed. A portrait A4 page and a landscape page can sit next
          to each other in the same file without any cropping or stretching. The new file is saved
          with a clear name such as <strong>report-merged.pdf</strong>, so it is easy to find in
          your downloads folder.
        </p>
      </article>

      <article className="guide-block" aria-labelledby="merge-why-title">
        <h2 id="merge-why-title">Why use MultiWork Merge PDF</h2>
        <div className="why-grid">
          {reasons.map((item) => (
            <div key={item.title} className="why-card">
              <h3>{item.title}</h3>
              <p>{item.text}</p>
            </div>
          ))}
        </div>
      </article>

      <article className="guide-block" aria-labelledby="merge-tips-title">
        <h2 id="merge-tips-title">Tips for a clean merged PDF</h2>
        <ul className="merge-tips-list">
          <li>
            <strong>Rename files first.</strong> If you sort by name, short names like
            &ldquo;01-cover&rdquo; and &ldquo;02-report&rdquo; give you the order you expect.
          </li>
          <li>
            <strong>Put the main file first.</strong> The merged PDF takes its name from the first
            file in the list, so pick the document that should lead.
          </li>
          <li>
            <strong>Use the file list for big documents.</strong> The List layout puts every file
            on one row with its page count, which makes reordering long sets quick.
          </li>
          <li>
            <strong>Check the pages view.</strong> Live PDF pages shows the real page order before
            merging, so you can catch a missing chapter or a blank scan early.
          </li>
          <li>
            <strong>Remove what you do not need.</strong> Delete an extra cover page or a duplicate
            invoice from the canvas before you merge, and the output stays tidy.
          </li>
          <li>
            <strong>Stay on this tab.</strong> Very large PDFs need a few seconds to copy every
            page, and keeping the tab open lets the browser finish the job.
          </li>
        </ul>
      </article>

      <article className="guide-block" aria-labelledby="merge-who-title">
        <h2 id="merge-who-title">Who needs a PDF merger?</h2>
        <p>
          Students combine notes, question papers and cover sheets into one file before
          submitting. Office teams join monthly reports, contracts and annexures so that the
          document reads in a clear order. Sellers collect invoices and shipping papers for their
          records. People at home merge bank statements, insurance letters and ID scans for a loan
          or visa application. In every case the job is the same: put two or more PDF files in the
          right order and save them as one document. A browser-based merger is the fastest way to
          do it because there is nothing to install and no upload limit to worry about.
        </p>
      </article>

      <article className="guide-block" aria-labelledby="merge-safe-title">
        <h2 id="merge-safe-title">Is it safe to merge PDFs online?</h2>
        <p>
          With MultiWork, yes. Most online tools ask you to upload your files to their server,
          wait for them to be processed and then download the result. That means your private
          documents travel over the internet and sit on a machine you do not control. This tool
          works in a different way. The PDF files are opened by your own browser, the pages are
          joined in memory and the download is created directly on your device. There is no
          upload step, no storage and no copy left on any server. When you close the tab, the file
          data is gone from memory. That makes it a good choice for contracts, medical papers,
          bank statements and any other document you would rather keep private.
        </p>
      </article>
      </div>
    </div>
  );
}
