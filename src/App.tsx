import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route, useLocation } from "react-router-dom";
import { lazy, Suspense, useEffect } from "react";
import { I18nProvider, useI18n } from "./hooks/useI18n";
import usePageTracking from "./hooks/usePageTracking";
import NotFound from "./pages/NotFound";
import HomeSkeleton from "./components/HomeSkeleton";
import ToolPageSkeleton from "./components/ToolPageSkeleton";
import AIDailyLimitNotice from "./components/AIDailyLimitNotice";

const Index = lazy(() => import("./pages/Index"));
const Merge = lazy(() => import("./pages/Merge"));
const Split = lazy(() => import("./pages/Split"));
const Compress = lazy(() => import("./pages/Compress"));
const Convert = lazy(() => import("./pages/Convert"));
const Rotate = lazy(() => import("./pages/Rotate"));
const BgRemover = lazy(() => import("./pages/BgRemover"));
const WatermarkRemover = lazy(() => import("./pages/WatermarkRemover"));
const Encrypt = lazy(() => import("./pages/Encrypt"));
const DeletePages = lazy(() => import("./pages/DeletePages"));
const ExtractPages = lazy(() => import("./pages/ExtractPages"));
const AddWatermark = lazy(() => import("./pages/AddWatermark"));
const PdfToWord = lazy(() => import("./pages/PdfToWord"));
const WordToPdf = lazy(() => import("./pages/WordToPdf"));
const AiSummarize = lazy(() => import("./pages/AiSummarize"));
const AiTranslate = lazy(() => import("./pages/AiTranslate"));
const AiQa = lazy(() => import("./pages/AiQa"));
const Batch = lazy(() => import("./pages/Batch"));
const Grayscale = lazy(() => import("./pages/Grayscale"));
const About = lazy(() => import("./pages/About"));
const Contact = lazy(() => import("./pages/Contact"));
const Blog = lazy(() => import("./pages/Blog"));
const Privacy = lazy(() => import("./pages/Privacy"));
const Terms = lazy(() => import("./pages/Terms"));
const PageNumbers = lazy(() => import("./pages/PageNumbers"));
const Flatten = lazy(() => import("./pages/Flatten"));
const UnlockPdf = lazy(() => import("./pages/UnlockPdf"));
const SEOLandingRouter = lazy(() => import("./pages/SEOLandingRouter"));
const AIDocumentTools = lazy(() => import("./pages/AIDocumentTools"));
const AIToolPage = lazy(() => import("./pages/AIToolPage"));
const ImageToPdf = lazy(() => import("./pages/ImageToPdf"));
const ReorderPages = lazy(() => import("./pages/ReorderPages"));
const PdfSignature = lazy(() => import("./pages/PdfSignature"));
const CropPages = lazy(() => import("./pages/CropPages"));
const PdfMetadata = lazy(() => import("./pages/PdfMetadata"));
const MergeImages = lazy(() => import("./pages/MergeImages"));
const OcrPdf = lazy(() => import("./pages/OcrPdf"));
const PdfEditor = lazy(() => import("./pages/PdfEditor"));
const SvgToImage = lazy(() => import("./pages/SvgToImage"));
const PdfToImages = lazy(() => import("./pages/PdfToImages"));
const PdfFormFiller = lazy(() => import("./pages/PdfFormFiller"));
const PdfRedact = lazy(() => import("./pages/PdfRedact"));
const ExcelToPdf = lazy(() => import("./pages/ExcelToPdf"));
const PowerPointToPdf = lazy(() => import("./pages/PowerPointToPdf"));
const WebpageToPdf = lazy(() => import("./pages/WebpageToPdf"));
const HeicToPdf = lazy(() => import("./pages/HeicToPdf"));
const RepairPdf = lazy(() => import("./pages/RepairPdf"));
const PdfBookmarks = lazy(() => import("./pages/PdfBookmarks"));
const PageSize = lazy(() => import("./pages/PageSize"));
const PdfToExcel = lazy(() => import("./pages/PdfToExcel"));
const EpubToPdf = lazy(() => import("./pages/EpubToPdf"));
const HtmlToPdf = lazy(() => import("./pages/HtmlToPdf"));
const UrlToPdf = lazy(() => import("./pages/UrlToPdf"));
const PdfA = lazy(() => import("./pages/PdfA"));
const ScanToPdf = lazy(() => import("./pages/ScanToPdf"));
const PdfOverlay = lazy(() => import("./pages/PdfOverlay"));
const PdfComparison = lazy(() => import("./pages/PdfComparison"));
const PdfToPowerPoint = lazy(() => import("./pages/PdfToPowerPoint"));
const MarkdownToPdf = lazy(() => import("./pages/MarkdownToPdf"));
const AiTableExtract = lazy(() => import("./pages/AiTableExtract"));
const AiClassify = lazy(() => import("./pages/AiClassify"));
const PdfToHtml = lazy(() => import("./pages/PdfToHtml"));
const PdfToMarkdown = lazy(() => import("./pages/PdfToMarkdown"));
const PdfToJson = lazy(() => import("./pages/PdfToJson"));
const PdfToDxf = lazy(() => import("./pages/PdfToDxf"));
const MergePdfImages = lazy(() => import("./pages/MergePdfImages"));
const AdminLogin = lazy(() => import("./pages/AdminLogin"));
const AdminDashboard = lazy(() => import("./pages/AdminDashboard"));
const AiContractAnalyzer = lazy(() => import("./pages/AiContractAnalyzer"));
const AiGrammarCheck = lazy(() => import("./pages/AiGrammarCheck"));
const AiPdfAutoFill = lazy(() => import("./pages/AiPdfAutoFill"));
const AiPdfGenerator = lazy(() => import("./pages/AiPdfGenerator"));
const AiPdfChat = lazy(() => import("./pages/AiPdfChat"));
const AiRewriter = lazy(() => import("./pages/AiRewriter"));
const AiHighlighter = lazy(() => import("./pages/AiHighlighter"));
const AiCitationExtractor = lazy(() => import("./pages/AiCitationExtractor"));
const AiInvoiceParser = lazy(() => import("./pages/AiInvoiceParser"));
const AiPdfTranslator = lazy(() => import("./pages/AiPdfTranslator"));
const AiMeetingNotes = lazy(() => import("./pages/AiMeetingNotes"));
const AiFormCreator = lazy(() => import("./pages/AiFormCreator"));
const AiAccessibilityChecker = lazy(() => import("./pages/AiAccessibilityChecker"));

const queryClient = new QueryClient();

const AnimatedRoutes = () => {
  const location = useLocation();
  usePageTracking();
  const { lang, setLang } = useI18n();

  // Arabic URLs live under /ar/... — strip the prefix so the same route table
  // matches, and force the Arabic UI while on them.
  const isArabicUrl = location.pathname === '/ar' || location.pathname.startsWith('/ar/');
  const strippedPathname = isArabicUrl ? location.pathname.replace(/^\/ar/, '') || '/' : location.pathname;

  useEffect(() => {
    if (isArabicUrl && lang !== 'ar') setLang('ar');
  }, [isArabicUrl, lang, setLang]);

  // Always land at the top of a newly opened tool page
  useEffect(() => {
    if (location.hash) return;
    window.scrollTo({ top: 0, left: 0, behavior: 'auto' });
  }, [location.pathname, location.hash]);

  return (
    <>
      <Routes location={{ ...location, pathname: strippedPathname }} key={strippedPathname}>
        <Route path="/" element={<Index />} />
        <Route path="/merge" element={<Merge />} />
        <Route path="/split" element={<Split />} />
        <Route path="/compress" element={<Compress />} />
        <Route path="/convert" element={<Convert />} />
        <Route path="/rotate" element={<Rotate />} />
        <Route path="/bg-remover" element={<BgRemover />} />
        <Route path="/watermark-remover" element={<WatermarkRemover />} />
        <Route path="/encrypt" element={<Encrypt />} />
        <Route path="/delete-pages" element={<DeletePages />} />
        <Route path="/extract-pages" element={<ExtractPages />} />
        <Route path="/add-watermark" element={<AddWatermark />} />
        <Route path="/pdf-to-word" element={<PdfToWord />} />
        <Route path="/word-to-pdf" element={<WordToPdf />} />
        <Route path="/ai-summarize" element={<AiSummarize />} />
        <Route path="/ai-translate" element={<AiTranslate />} />
        <Route path="/ai-qa" element={<AiQa />} />
        <Route path="/batch" element={<Batch />} />
        <Route path="/grayscale" element={<Grayscale />} />
        <Route path="/page-numbers" element={<PageNumbers />} />
        <Route path="/flatten" element={<Flatten />} />
        <Route path="/unlock-pdf" element={<UnlockPdf />} />
        <Route path="/about" element={<About />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/blog" element={<Blog />} />
        <Route path="/blog/:slug" element={<Blog />} />
        <Route path="/privacy" element={<Privacy />} />
        <Route path="/terms" element={<Terms />} />
        <Route path="/tools/:slug" element={<SEOLandingRouter />} />
        <Route path="/ai-document-tools" element={<AIDocumentTools />} />
        <Route path="/image-to-pdf" element={<ImageToPdf />} />
        <Route path="/reorder-pages" element={<ReorderPages />} />
        <Route path="/pdf-signature" element={<PdfSignature />} />
        <Route path="/crop-pages" element={<CropPages />} />
        <Route path="/pdf-metadata" element={<PdfMetadata />} />
        <Route path="/merge-images" element={<MergeImages />} />
        <Route path="/ocr-pdf" element={<OcrPdf />} />
        <Route path="/pdf-editor" element={<PdfEditor />} />
        <Route path="/svg-to-image" element={<SvgToImage />} />
        <Route path="/pdf-to-images" element={<PdfToImages />} />
        <Route path="/pdf-form-filler" element={<PdfFormFiller />} />
        <Route path="/pdf-redact" element={<PdfRedact />} />
        <Route path="/excel-to-pdf" element={<ExcelToPdf />} />
        <Route path="/pdf-to-excel" element={<PdfToExcel />} />
        <Route path="/pptx-to-pdf" element={<PowerPointToPdf />} />
        <Route path="/webpage-to-pdf" element={<WebpageToPdf />} />
        <Route path="/heic-to-pdf" element={<HeicToPdf />} />
        <Route path="/repair-pdf" element={<RepairPdf />} />
        <Route path="/pdf-bookmarks" element={<PdfBookmarks />} />
        <Route path="/page-size" element={<PageSize />} />
        <Route path="/epub-to-pdf" element={<EpubToPdf />} />
        <Route path="/html-to-pdf" element={<HtmlToPdf />} />
        <Route path="/url-to-pdf" element={<UrlToPdf />} />
        <Route path="/pdf-a" element={<PdfA />} />
        <Route path="/scan-to-pdf" element={<ScanToPdf />} />
        <Route path="/pdf-overlay" element={<PdfOverlay />} />
        <Route path="/compare-pdf" element={<PdfComparison />} />
        <Route path="/pdf-to-powerpoint" element={<PdfToPowerPoint />} />
        <Route path="/markdown-to-pdf" element={<MarkdownToPdf />} />
        <Route path="/ai-table-extract" element={<AiTableExtract />} />
        <Route path="/ai-classify" element={<AiClassify />} />
        <Route path="/pdf-to-html" element={<PdfToHtml />} />
        <Route path="/pdf-to-markdown" element={<PdfToMarkdown />} />
        <Route path="/pdf-to-json" element={<PdfToJson />} />
        <Route path="/pdf-to-dxf" element={<PdfToDxf />} />
        <Route path="/merge-pdf-images" element={<MergePdfImages />} />
        <Route path="/ai-document-map" element={<AIToolPage />} />
        <Route path="/ai-document-timeline" element={<AIToolPage />} />
        <Route path="/ai-keyword-extractor" element={<AIToolPage />} />
        <Route path="/ai-idea-generator-from-document" element={<AIToolPage />} />
        <Route path="/ai-report-generator" element={<AIToolPage />} />
        <Route path="/ai-policy-generator" element={<AIToolPage />} />
        <Route path="/ai-presentation-generator" element={<AIToolPage />} />
        <Route path="/compare-documents-ai" element={<AIToolPage />} />
        <Route path="/ai-fact-check-document" element={<AIToolPage />} />
        <Route path="/ai-generate-questions-from-document" element={<AIToolPage />} />
        <Route path="/ai-knowledge-extractor" element={<AIToolPage />} />
        <Route path="/ai-task-extractor" element={<AIToolPage />} />
        <Route path="/ai-email-from-document" element={<AIToolPage />} />
        <Route path="/ai-document-tagger" element={<AIToolPage />} />
        <Route path="/ai-document-rewriter" element={<AIToolPage />} />
        <Route path="/ai-expand-text" element={<AIToolPage />} />
        <Route path="/ai-multi-level-summary" element={<AIToolPage />} />
        <Route path="/ai-action-items" element={<AIToolPage />} />
        <Route path="/ai-knowledge-graph" element={<AIToolPage />} />
        <Route path="/ai-entity-extractor" element={<AIToolPage />} />
        <Route path="/ai-risk-detector" element={<AIToolPage />} />
        <Route path="/ai-compliance-check" element={<AIToolPage />} />
        <Route path="/ai-duplicate-detector" element={<AIToolPage />} />
        <Route path="/ai-writing-analyzer" element={<AIToolPage />} />
        <Route path="/ai-document-classifier" element={<AIToolPage />} />
        <Route path="/ai-title-generator" element={<AIToolPage />} />
        <Route path="/ai-summary-slides" element={<AIToolPage />} />
        <Route path="/ai-data-insights" element={<AIToolPage />} />
        <Route path="/ai-outline-generator" element={<AIToolPage />} />
        <Route path="/ai-tone-converter" element={<AIToolPage />} />
        <Route path="/ai-document-qa" element={<AIToolPage />} />
        <Route path="/ai-key-takeaways" element={<AIToolPage />} />
        <Route path="/ai-learning-notes" element={<AIToolPage />} />
        <Route path="/ai-flashcard-generator" element={<AIToolPage />} />
        <Route path="/ai-concept-explainer" element={<AIToolPage />} />
        <Route path="/ai-abstract-generator" element={<AIToolPage />} />
        <Route path="/ai-headline-generator" element={<AIToolPage />} />
        <Route path="/ai-highlight-important-parts" element={<AIToolPage />} />
        <Route path="/ai-topic-detector" element={<AIToolPage />} />
        <Route path="/ai-document-similarity" element={<AIToolPage />} />
        
        <Route path="/admin-login" element={<AdminLogin />} />
        <Route path="/admin" element={<AdminDashboard />} />
        <Route path="/ai-contract-analyzer" element={<AiContractAnalyzer />} />
        <Route path="/ai-grammar-check" element={<AiGrammarCheck />} />
        <Route path="/ai-pdf-autofill" element={<AiPdfAutoFill />} />
        <Route path="/ai-pdf-generator" element={<AiPdfGenerator />} />
        <Route path="/ai-pdf-chat" element={<AiPdfChat />} />
        <Route path="/ai-rewriter" element={<AiRewriter />} />
        <Route path="/ai-highlighter" element={<AiHighlighter />} />
        <Route path="/ai-citation-extractor" element={<AiCitationExtractor />} />
        <Route path="/ai-invoice-parser" element={<AiInvoiceParser />} />
        <Route path="/ai-pdf-translator" element={<AiPdfTranslator />} />
        <Route path="/ai-meeting-notes" element={<AiMeetingNotes />} />
        <Route path="/ai-form-creator" element={<AiFormCreator />} />
        <Route path="/ai-accessibility-check" element={<AiAccessibilityChecker />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
    </>
  );
};

const PWAInstallPrompt = lazy(() => import("./components/PWAInstallPrompt"));
// Non-essential: if its file fails to load (stale deploy), render nothing instead of blanking the app.
const CommandPalette = lazy(() =>
  import("./components/CommandPalette").catch(() => ({ default: () => null }))
);

const KeyboardShortcuts = lazy(() => import("./components/KeyboardShortcuts"));
const CookieConsent = lazy(() => import("./components/CookieConsent"));
const ProcessingHistory = lazy(() => import("./components/ProcessingHistory"));

const App = () => (
  <I18nProvider>
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <Toaster />
        <Sonner />
        <BrowserRouter>
          <AIDailyLimitNotice />
          <Suspense fallback={<HomeSkeleton />}>
            <AnimatedRoutes />
          </Suspense>
          <Suspense fallback={null}>
            <PWAInstallPrompt />
          </Suspense>
          <Suspense fallback={null}>
            <CommandPalette />
          </Suspense>


          <Suspense fallback={null}>
            <KeyboardShortcuts />
          </Suspense>
          <Suspense fallback={null}>
            <CookieConsent />
          </Suspense>
          <Suspense fallback={null}>
            <ProcessingHistory />
          </Suspense>
        </BrowserRouter>
      </TooltipProvider>
    </QueryClientProvider>
  </I18nProvider>
);

export default App;
