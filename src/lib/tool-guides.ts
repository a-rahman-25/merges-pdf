// Tool-specific guide content (EN + AR) for the main tool pages.
// Rendered by <ToolGuide /> on the page and by scripts/prerender.mjs in the
// static HTML, so visitors and crawlers see the same text.

export type GuideStep = [title: string, desc: string];

export interface GuideContent {
  heading: string;
  intro: string;
  steps: GuideStep[];
  tipsHeading: string;
  tips: string[];
}

export interface ToolGuide {
  related: string[];
  en: GuideContent;
  ar: GuideContent;
}

export const toolGuides: Record<string, ToolGuide> = {
  '/merge': {
    related: ['/split', '/compress', '/image-to-pdf', '/rotate'],
    en: {
      heading: 'How to merge PDF files',
      intro:
        'Combine contracts, invoices, ID scans or report chapters into one PDF in a few seconds. The files are joined in your browser, so nothing is uploaded and there is no size-based waiting queue.',
      steps: [
        ['Add your PDFs', 'Drop two or more PDF files into the box, or click to choose them from your device.'],
        ['Put them in order', 'Drag the files into the order you want them to appear in the final document.'],
        ['Merge', 'Click Merge PDFs. Every page of every file is copied into one new document.'],
        ['Download', 'Check the page count and file size in the summary, then save your merged PDF.'],
      ],
      tipsHeading: 'Good to know',
      tips: [
        'Applying for a visa, a job or a government service? Merge all required documents into one file so you upload a single PDF.',
        'If the merged file is too big for an upload limit, run it through Compress PDF afterwards.',
        'Scanned photos? Convert them with Image to PDF first, then merge them with your other PDFs.',
      ],
    },
    ar: {
      heading: 'كيف تدمج ملفات PDF',
      intro:
        'اجمع العقود أو الفواتير أو صور الهوية أو فصول التقرير في ملف PDF واحد خلال ثوانٍ. يتم الدمج داخل متصفحك، فلا يُرفع أي ملف ولا توجد قائمة انتظار.',
      steps: [
        ['أضف ملفات PDF', 'اسحب ملفين أو أكثر إلى المربع، أو انقر لاختيارها من جهازك.'],
        ['رتّب الملفات', 'اسحب الملفات لترتيبها بالشكل الذي تريده في المستند النهائي.'],
        ['ادمج', 'انقر على «دمج». تُنسخ جميع صفحات كل ملف إلى مستند واحد جديد.'],
        ['نزّل الملف', 'راجع عدد الصفحات وحجم الملف في الملخص، ثم احفظ ملف PDF المدمج.'],
      ],
      tipsHeading: 'معلومات مفيدة',
      tips: [
        'تقدّم على تأشيرة أو وظيفة أو خدمة حكومية؟ ادمج جميع المستندات المطلوبة في ملف واحد لترفع ملف PDF واحداً فقط.',
        'إذا كان الملف المدمج أكبر من الحد المسموح للرفع، استخدم أداة ضغط PDF بعد الدمج.',
        'لديك صور ممسوحة؟ حوّلها أولاً بأداة «صور إلى PDF» ثم ادمجها مع ملفاتك الأخرى.',
      ],
    },
  },

  '/compress': {
    related: ['/merge', '/split', '/pdf-to-images', '/image-to-pdf'],
    en: {
      heading: 'How to compress a PDF',
      intro:
        'Shrink a PDF so it fits email attachments and portal upload limits. Scanned documents and photo-heavy files usually shrink the most — often by 50–90%.',
      steps: [
        ['Add your PDF', 'Drop the file into the box or click to choose it.'],
        ['Pick a level', 'Light is lossless and keeps text selectable. Recommended gives big savings with good quality. Maximum makes the smallest file.'],
        ['Compress', 'Click Compress PDF. Progress is shown page by page for longer documents.'],
        ['Compare and download', 'See the original size, the new size and the percentage saved, then download.'],
      ],
      tipsHeading: 'Good to know',
      tips: [
        'Government and HR portals often limit uploads to 1–5 MB. Recommended usually gets a scanned document under that.',
        'Recommended and Maximum turn each page into an image, so text can no longer be selected. Use Light if you need to copy text later.',
        'If a file barely shrinks, it is probably text-only and already small — try Maximum for scans and photos.',
      ],
    },
    ar: {
      heading: 'كيف تضغط ملف PDF',
      intro:
        'قلّل حجم ملف PDF ليناسب مرفقات البريد الإلكتروني وحدود الرفع في المواقع والمنصات. المستندات الممسوحة ضوئياً والملفات المليئة بالصور هي الأكثر استفادة، وغالباً يقل حجمها بنسبة 50–90%.',
      steps: [
        ['أضف ملف PDF', 'اسحب الملف إلى المربع أو انقر لاختياره.'],
        ['اختر مستوى الضغط', '«خفيف» بدون فقدان جودة ويبقي النص قابلاً للتحديد. «موصى به» يوفّر مساحة كبيرة بجودة جيدة. «أقصى» يعطي أصغر حجم ممكن.'],
        ['اضغط الملف', 'انقر على «ضغط PDF». يظهر التقدّم صفحةً بصفحة في المستندات الطويلة.'],
        ['قارن ونزّل', 'شاهد الحجم الأصلي والحجم الجديد ونسبة التوفير، ثم نزّل الملف.'],
      ],
      tipsHeading: 'معلومات مفيدة',
      tips: [
        'كثير من المنصات الحكومية وأنظمة الموارد البشرية تحدّ حجم الرفع بين 1 و5 ميجابايت، ومستوى «موصى به» يكفي عادةً للمستندات الممسوحة.',
        'مستوى «موصى به» و«أقصى» يحوّلان كل صفحة إلى صورة، فلا يمكن تحديد النص بعدها. استخدم «خفيف» إذا كنت تحتاج نسخ النص لاحقاً.',
        'إذا لم يصغر الملف كثيراً فهو غالباً ملف نصي صغير أصلاً. جرّب «أقصى» مع الصور والمستندات الممسوحة.',
      ],
    },
  },

  '/pdf-to-word': {
    related: ['/word-to-pdf', '/ocr-pdf', '/pdf-to-images', '/compress'],
    en: {
      heading: 'How to convert PDF to Word',
      intro:
        'Turn a PDF into an editable .docx file you can open in Microsoft Word or Google Docs. Scanned pages are read with built-in OCR, including Arabic.',
      steps: [
        ['Add your PDF', 'Drop the PDF into the box or click to choose it.'],
        ['Choose the OCR language', 'Only needed for scanned pages — pick English, Arabic or another language the document is written in.'],
        ['Convert', 'Click Convert to Word. Text, multi-column layouts and (optionally) images are rebuilt into a Word document.'],
        ['Review and download', 'Check the summary — scanned pages and low-confidence lines are listed — then download the .docx.'],
      ],
      tipsHeading: 'Good to know',
      tips: [
        'PDFs created from Word or Excel convert best, because the text is already inside the file.',
        'For scanned contracts or letters, choose the right OCR language before converting — Arabic text needs the Arabic setting.',
        'Need just the text, not the layout? Use the "Download extracted text (.txt)" option.',
      ],
    },
    ar: {
      heading: 'كيف تحوّل PDF إلى Word',
      intro:
        'حوّل ملف PDF إلى مستند ‎.docx‎ قابل للتعديل تفتحه في Microsoft Word أو Google Docs. الصفحات الممسوحة ضوئياً تُقرأ تلقائياً بتقنية التعرّف على النصوص (OCR)، بما فيها العربية.',
      steps: [
        ['أضف ملف PDF', 'اسحب الملف إلى المربع أو انقر لاختياره.'],
        ['اختر لغة التعرّف على النص', 'مطلوبة فقط للصفحات الممسوحة — اختر العربية أو الإنجليزية أو لغة المستند.'],
        ['حوّل الملف', 'انقر على «تحويل إلى Word». يُعاد بناء النص والأعمدة والصور (اختيارياً) في مستند Word.'],
        ['راجع ونزّل', 'راجع الملخص — تظهر فيه الصفحات الممسوحة والأسطر غير الواضحة — ثم نزّل ملف ‎.docx‎.'],
      ],
      tipsHeading: 'معلومات مفيدة',
      tips: [
        'ملفات PDF المُنشأة من Word أو Excel تتحوّل بأفضل جودة لأن النص موجود داخل الملف.',
        'للعقود أو الخطابات الممسوحة ضوئياً، اختر لغة OCR الصحيحة قبل التحويل — النص العربي يحتاج إعداد اللغة العربية.',
        'تحتاج النص فقط بدون التنسيق؟ استخدم خيار «تنزيل النص المستخرج (‎.txt‎)».',
      ],
    },
  },

  '/word-to-pdf': {
    related: ['/pdf-to-word', '/merge', '/compress', '/pdf-signature'],
    en: {
      heading: 'How to convert Word to PDF',
      intro:
        'Save a Word document as a PDF that looks the same on every device. Headings, bold text, lists, tables, images and Arabic text are all kept.',
      steps: [
        ['Add your Word file', 'Choose a .docx document. Older .doc files need to be saved as .docx in Word first.'],
        ['Convert and preview', 'Click Convert to PDF and check the preview of your document.'],
        ['Save as PDF', 'Click Save as PDF and choose "Save as PDF" as the destination in the window that opens.'],
      ],
      tipsHeading: 'Good to know',
      tips: [
        'The text in the PDF stays selectable and searchable — it is not turned into an image.',
        'Arabic paragraphs flow right-to-left automatically, even in documents that mix Arabic and English.',
        'On iPhone or iPad, use Share → Save to Files after tapping Save as PDF.',
      ],
    },
    ar: {
      heading: 'كيف تحوّل Word إلى PDF',
      intro:
        'احفظ مستند Word كملف PDF يظهر بنفس الشكل على أي جهاز. تبقى العناوين والنص العريض والقوائم والجداول والصور والنص العربي كما هي.',
      steps: [
        ['أضف ملف Word', 'اختر مستند ‎.docx‎. الملفات القديمة ‎.doc‎ تحتاج حفظها بصيغة ‎.docx‎ من Word أولاً.'],
        ['حوّل وعاين', 'انقر على «تحويل إلى PDF» وراجع معاينة المستند.'],
        ['احفظ كملف PDF', 'انقر على «حفظ كـ PDF» واختر «Save as PDF» كوجهة في النافذة التي تظهر.'],
      ],
      tipsHeading: 'معلومات مفيدة',
      tips: [
        'يبقى النص في ملف PDF قابلاً للتحديد والبحث — لا يتحوّل إلى صورة.',
        'الفقرات العربية تُعرض من اليمين إلى اليسار تلقائياً، حتى في المستندات التي تجمع العربية والإنجليزية.',
        'على iPhone أو iPad اضغط «مشاركة» ثم «حفظ في الملفات» بعد الضغط على «حفظ كـ PDF».',
      ],
    },
  },

  '/split': {
    related: ['/merge', '/rotate', '/compress', '/pdf-to-images'],
    en: {
      heading: 'How to split a PDF',
      intro:
        'Pull out the pages you need from a long PDF — a single invoice from a monthly statement, or one chapter from a report — without changing the original file.',
      steps: [
        ['Add your PDF', 'Drop the file into the box or click to choose it.'],
        ['Choose how to split', 'All Pages saves every page as its own PDF. Page Range extracts the pages you type, such as 1-3, 5, 8-10.'],
        ['Split', 'Click Split. Your original file is not changed.'],
        ['Download', 'Download the extracted pages.'],
      ],
      tipsHeading: 'Good to know',
      tips: [
        'Use commas and dashes in Page Range: "2-4, 7" takes pages 2, 3, 4 and 7 into one new PDF.',
        'Need to remove a few pages instead? Delete Pages does it in one step.',
        'Split a large scan into smaller parts when a portal rejects one big file.',
      ],
    },
    ar: {
      heading: 'كيف تقسّم ملف PDF',
      intro:
        'استخرج الصفحات التي تحتاجها من ملف PDF طويل — فاتورة واحدة من كشف شهري أو فصل واحد من تقرير — بدون تغيير الملف الأصلي.',
      steps: [
        ['أضف ملف PDF', 'اسحب الملف إلى المربع أو انقر لاختياره.'],
        ['اختر طريقة التقسيم', '«كل الصفحات» يحفظ كل صفحة كملف PDF منفصل. «نطاق صفحات» يستخرج الصفحات التي تكتبها مثل 1-3، 5، 8-10.'],
        ['قسّم الملف', 'انقر على «تقسيم». لا يتغيّر ملفك الأصلي.'],
        ['نزّل', 'نزّل الصفحات المستخرجة.'],
      ],
      tipsHeading: 'معلومات مفيدة',
      tips: [
        'استخدم الفواصل والشرطات في «نطاق صفحات»: «2-4، 7» يأخذ الصفحات 2 و3 و4 و7 في ملف PDF جديد واحد.',
        'تريد حذف بعض الصفحات فقط؟ أداة «حذف الصفحات» تفعل ذلك بخطوة واحدة.',
        'قسّم الملف الممسوح الكبير إلى أجزاء أصغر عندما ترفض المنصة ملفاً واحداً كبيراً.',
      ],
    },
  },

  '/image-to-pdf': {
    related: ['/pdf-to-images', '/merge', '/compress', '/ocr-pdf'],
    en: {
      heading: 'How to convert images to PDF',
      intro:
        'Turn phone photos and screenshots into one tidy PDF — perfect for receipts, ID cards, certificates and handwritten notes. JPG, PNG and WEBP are supported.',
      steps: [
        ['Add your images', 'Drop JPG, PNG or WEBP images into the box, or click to choose them.'],
        ['Arrange them', 'Drag the images into the order you want the pages to appear.'],
        ['Convert', 'Click Convert. Each image becomes one page of the PDF.'],
        ['Download', 'Check the page count and size, then download your PDF.'],
      ],
      tipsHeading: 'Good to know',
      tips: [
        'Photograph documents on a dark, flat surface in good light — the PDF will look much cleaner.',
        'Need to search or copy the text from your photos later? Run the PDF through OCR.',
        'For many photos, compress the finished PDF to keep it small enough to email.',
      ],
    },
    ar: {
      heading: 'كيف تحوّل الصور إلى PDF',
      intro:
        'حوّل صور الجوال ولقطات الشاشة إلى ملف PDF واحد مرتّب — مناسب للإيصالات وبطاقات الهوية والشهادات والملاحظات المكتوبة بخط اليد. يدعم صيغ JPG وPNG وWEBP.',
      steps: [
        ['أضف الصور', 'اسحب صور JPG أو PNG أو WEBP إلى المربع، أو انقر لاختيارها.'],
        ['رتّب الصور', 'اسحب الصور لترتيبها حسب ترتيب الصفحات الذي تريده.'],
        ['حوّل', 'انقر على «تحويل». كل صورة تصبح صفحة في ملف PDF.'],
        ['نزّل', 'راجع عدد الصفحات والحجم، ثم نزّل ملف PDF.'],
      ],
      tipsHeading: 'معلومات مفيدة',
      tips: [
        'صوّر المستندات على سطح داكن ومستوٍ وفي إضاءة جيدة — سيبدو ملف PDF أوضح بكثير.',
        'تحتاج البحث في النص أو نسخه من الصور لاحقاً؟ استخدم أداة OCR على ملف PDF.',
        'إذا كانت الصور كثيرة، اضغط ملف PDF النهائي ليبقى صغيراً ومناسباً للإرسال بالبريد.',
      ],
    },
  },

  '/pdf-to-images': {
    related: ['/image-to-pdf', '/split', '/compress', '/ocr-pdf'],
    en: {
      heading: 'How to convert PDF to JPG or PNG',
      intro:
        'Save every page of a PDF as a picture — handy for sharing a page on WhatsApp, adding it to a presentation or posting it online.',
      steps: [
        ['Add your PDF', 'Drop the file into the box or click to choose it.'],
        ['Choose format and quality', 'Pick JPG for smaller files or PNG for sharp text and graphics, and set the resolution.'],
        ['Convert', 'Click Convert to Images. Each page becomes one image.'],
        ['Download', 'Save single pages, or download all images together in one ZIP file.'],
      ],
      tipsHeading: 'Good to know',
      tips: [
        'PNG keeps text and lines crisp; JPG is better for photos and smaller file sizes.',
        'A higher resolution gives sharper images but bigger files — the default suits most screens.',
        'Need only one page? Split the PDF first, then convert just that page.',
      ],
    },
    ar: {
      heading: 'كيف تحوّل PDF إلى صور JPG أو PNG',
      intro:
        'احفظ كل صفحة من ملف PDF كصورة — مفيد لمشاركة صفحة على واتساب أو إضافتها إلى عرض تقديمي أو نشرها على الإنترنت.',
      steps: [
        ['أضف ملف PDF', 'اسحب الملف إلى المربع أو انقر لاختياره.'],
        ['اختر الصيغة والجودة', 'اختر JPG لحجم أصغر أو PNG لنص ورسومات أوضح، وحدّد الدقة.'],
        ['حوّل', 'انقر على «تحويل إلى صور». كل صفحة تصبح صورة.'],
        ['نزّل', 'احفظ الصفحات منفردة، أو نزّل كل الصور معاً في ملف ZIP واحد.'],
      ],
      tipsHeading: 'معلومات مفيدة',
      tips: [
        'صيغة PNG تحافظ على وضوح النص والخطوط، وصيغة JPG أفضل للصور وأصغر حجماً.',
        'الدقة الأعلى تعطي صوراً أوضح لكن بحجم أكبر — الإعداد الافتراضي يناسب معظم الشاشات.',
        'تحتاج صفحة واحدة فقط؟ قسّم ملف PDF أولاً ثم حوّل تلك الصفحة فقط.',
      ],
    },
  },

  '/ocr-pdf': {
    related: ['/pdf-to-word', '/image-to-pdf', '/compress', '/pdf-to-images'],
    en: {
      heading: 'How to extract text from a scanned PDF (OCR)',
      intro:
        'Scanned documents are just pictures of text. OCR reads them and gives you real text you can copy, search and edit — in Arabic, English and other languages.',
      steps: [
        ['Add your scan', 'Drop a scanned PDF into the box or click to choose it.'],
        ['Choose the language', 'Select the language the document is written in — Arabic and English are both supported.'],
        ['Start OCR', 'Click Start OCR. Each page is read in your browser, so the first run may take a moment while the language data loads.'],
        ['Copy or download', 'Copy the extracted text or download it as a file.'],
      ],
      tipsHeading: 'Good to know',
      tips: [
        'Clear, straight scans give the best results. Very small or blurry text is harder to read.',
        'Choosing the wrong language is the most common cause of bad results — match it to the document.',
        'Want an editable Word file with the layout instead of plain text? Use PDF to Word, which runs the same OCR.',
      ],
    },
    ar: {
      heading: 'كيف تستخرج النص من ملف PDF ممسوح ضوئياً (OCR)',
      intro:
        'المستندات الممسوحة ضوئياً هي مجرد صور للنص. تقنية OCR تقرأها وتعطيك نصاً حقيقياً يمكنك نسخه والبحث فيه وتعديله — بالعربية والإنجليزية ولغات أخرى.',
      steps: [
        ['أضف الملف الممسوح', 'اسحب ملف PDF ممسوحاً إلى المربع أو انقر لاختياره.'],
        ['اختر اللغة', 'اختر لغة المستند — العربية والإنجليزية مدعومتان.'],
        ['ابدأ التعرّف على النص', 'انقر على «بدء OCR». تُقرأ كل صفحة داخل متصفحك، وقد يستغرق التشغيل الأول لحظات حتى يتم تحميل بيانات اللغة.'],
        ['انسخ أو نزّل', 'انسخ النص المستخرج أو نزّله كملف.'],
      ],
      tipsHeading: 'معلومات مفيدة',
      tips: [
        'المسح الواضح والمستقيم يعطي أفضل النتائج، والنص الصغير جداً أو غير الواضح أصعب في القراءة.',
        'اختيار لغة خاطئة هو أكثر سبب لنتائج ضعيفة — اختر لغة المستند نفسه.',
        'تريد ملف Word قابلاً للتعديل مع التنسيق بدلاً من نص فقط؟ استخدم أداة PDF إلى Word، فهي تستخدم نفس تقنية OCR.',
      ],
    },
  },

  '/pdf-signature': {
    related: ['/merge', '/word-to-pdf', '/compress', '/pdf-to-word'],
    en: {
      heading: 'How to sign a PDF',
      intro:
        'Add your signature, your name and the date to any PDF — no printing, scanning or account needed. Your document never leaves your device.',
      steps: [
        ['Add your PDF', 'Drop the document you need to sign into the box.'],
        ['Create your signature', 'Draw it with your mouse or finger, type your name in a signature font, or upload a photo of your signature.'],
        ['Place it', 'Click Add Signature, then drag it to the right spot. Use Add Date and Add Name the same way.'],
        ['Download', 'Download the signed PDF.'],
      ],
      tipsHeading: 'Good to know',
      tips: [
        'For an uploaded signature, sign on white paper and photograph it in good light for a clean result.',
        'You can place signatures on several pages, for example initials on every page of a contract.',
        'This is a simple electronic signature. Some official processes require a certified digital signature instead — check with the organisation if unsure.',
      ],
    },
    ar: {
      heading: 'كيف توقّع ملف PDF',
      intro:
        'أضف توقيعك واسمك والتاريخ إلى أي ملف PDF — بدون طباعة أو مسح ضوئي أو إنشاء حساب. مستندك لا يغادر جهازك.',
      steps: [
        ['أضف ملف PDF', 'اسحب المستند الذي تريد توقيعه إلى المربع.'],
        ['أنشئ توقيعك', 'ارسمه بالماوس أو بإصبعك، أو اكتب اسمك بخط توقيع، أو ارفع صورة لتوقيعك.'],
        ['ضع التوقيع', 'انقر على «إضافة توقيع» ثم اسحبه إلى المكان المناسب. أضف التاريخ والاسم بنفس الطريقة.'],
        ['نزّل', 'نزّل ملف PDF الموقّع.'],
      ],
      tipsHeading: 'معلومات مفيدة',
      tips: [
        'إذا رفعت صورة توقيع، وقّع على ورقة بيضاء وصوّرها في إضاءة جيدة لنتيجة نظيفة.',
        'يمكنك وضع التوقيع على عدة صفحات، مثل الأحرف الأولى على كل صفحة من العقد.',
        'هذا توقيع إلكتروني بسيط. بعض الإجراءات الرسمية تتطلب توقيعاً رقمياً معتمداً — تأكد من الجهة المعنية إذا لم تكن متأكداً.',
      ],
    },
  },

  '/rotate': {
    related: ['/merge', '/split', '/compress', '/pdf-to-images'],
    en: {
      heading: 'How to rotate a PDF',
      intro:
        'Fix pages that were scanned sideways or upside down and save the corrected PDF — the rotation is permanent, so it opens the right way everywhere.',
      steps: [
        ['Add your PDF', 'Drop the file into the box or click to choose it.'],
        ['Choose the angle', 'Pick 90°, 180° or 270° to turn the pages clockwise.'],
        ['Rotate', 'Click Rotate PDF. All pages are turned by the angle you chose.'],
        ['Download', 'Download the rotated PDF.'],
      ],
      tipsHeading: 'Good to know',
      tips: [
        'Upside-down scan? Use 180°. Sideways landscape pages usually need 90° or 270°.',
        'Rotating does not change quality — the page content is not re-compressed.',
        'Only some pages are wrong? Split them out, rotate them, then merge the file back together.',
      ],
    },
    ar: {
      heading: 'كيف تدوّر ملف PDF',
      intro:
        'صحّح الصفحات الممسوحة بشكل جانبي أو مقلوب واحفظ ملف PDF المعدّل — التدوير دائم، فيفتح الملف بالاتجاه الصحيح في أي مكان.',
      steps: [
        ['أضف ملف PDF', 'اسحب الملف إلى المربع أو انقر لاختياره.'],
        ['اختر الزاوية', 'اختر 90° أو 180° أو 270° لتدوير الصفحات باتجاه عقارب الساعة.'],
        ['دوّر', 'انقر على «تدوير PDF». تُدوَّر جميع الصفحات بالزاوية التي اخترتها.'],
        ['نزّل', 'نزّل ملف PDF بعد التدوير.'],
      ],
      tipsHeading: 'معلومات مفيدة',
      tips: [
        'مسح مقلوب؟ استخدم 180°. الصفحات الجانبية تحتاج غالباً 90° أو 270°.',
        'التدوير لا يغيّر الجودة — لا يُعاد ضغط محتوى الصفحة.',
        'بعض الصفحات فقط خاطئة؟ افصلها بأداة التقسيم ودوّرها ثم ادمج الملف من جديد.',
      ],
    },
  },
  '/pdf-to-excel': {
    related: ['/pdf-to-word', '/ocr-pdf', '/split', '/compress'],
    en: {
      heading: 'How to convert PDF to Excel',
      intro:
        'Pull the text and numbers out of a PDF report, statement or price list into a spreadsheet you can sort and calculate with. The extraction runs in your browser, so financial documents never leave your device.',
      steps: [
        ['Add your PDF', 'Drop a PDF into the box, or click to choose it from your device.'],
        ['Extract the data', 'The tool reads each line of text and splits it into cells by position, page by page.'],
        ['Check the preview', 'Look over the extracted rows to make sure the columns line up the way you expect.'],
        ['Download', 'Save the result as an Excel file (.xlsx), or as CSV for Google Sheets and other apps.'],
      ],
      tipsHeading: 'Good to know',
      tips: [
        'Works best with PDFs created from software (invoices, bank statements, reports), where the text can be selected.',
        'Scanned pages are pictures, not text. Run them through OCR PDF first, then convert.',
        'Only need a few pages? Use Split PDF first so the spreadsheet only contains the table you need.',
      ],
    },
    ar: {
      heading: 'كيف تحوّل PDF إلى Excel',
      intro:
        'استخرج النصوص والأرقام من تقرير أو كشف حساب أو قائمة أسعار بصيغة PDF إلى جدول بيانات يمكنك ترتيبه وإجراء الحسابات عليه. تتم المعالجة داخل متصفحك، فلا تغادر مستنداتك المالية جهازك.',
      steps: [
        ['أضف ملف PDF', 'اسحب ملف PDF إلى المربع، أو انقر لاختياره من جهازك.'],
        ['استخرج البيانات', 'تقرأ الأداة كل سطر نصي وتقسّمه إلى خلايا حسب موقعه، صفحة بعد صفحة.'],
        ['راجع المعاينة', 'تأكد من أن الأعمدة مرتبة بالشكل المتوقع في الصفوف المستخرجة.'],
        ['نزّل الملف', 'احفظ النتيجة كملف Excel ‏(.xlsx)، أو بصيغة CSV لاستخدامها في Google Sheets.'],
      ],
      tipsHeading: 'معلومات مفيدة',
      tips: [
        'تعمل الأداة بأفضل شكل مع ملفات PDF المُنشأة من البرامج (فواتير، كشوف حسابات، تقارير) التي يمكن تحديد النص فيها.',
        'الصفحات الممسوحة ضوئياً عبارة عن صور وليست نصاً. استخدم أداة OCR أولاً ثم حوّل الملف.',
        'تحتاج صفحات معيّنة فقط؟ استخدم تقسيم PDF أولاً ليحتوي الجدول على البيانات التي تحتاجها فقط.',
      ],
    },
  },
  '/pdf-to-powerpoint': {
    related: ['/pdf-to-images', '/pdf-to-word', '/compress', '/merge'],
    en: {
      heading: 'How to convert PDF to PowerPoint',
      intro:
        'Turn a PDF into a PowerPoint (.pptx) file you can present, reorder and add slides to. Each page becomes its own slide, and the page text is copied into the speaker notes.',
      steps: [
        ['Add your PDF', 'Drop the PDF into the box, or click to choose it from your device.'],
        ['Convert', 'Click Convert to PowerPoint. Every page is rendered as a sharp slide image.'],
        ['Check the slides', 'Look over the slide previews to confirm all pages came through.'],
        ['Download the .pptx', 'Save the file and open it in PowerPoint, Keynote or Google Slides.'],
      ],
      tipsHeading: 'Good to know',
      tips: [
        'Slides keep the exact look of the PDF, including fonts, charts and Arabic text, because each page is placed as a picture.',
        'Because slides are pictures, you edit them by adding new text boxes or shapes on top rather than changing the original text.',
        'Need the text to edit freely instead? Use PDF to Word.',
      ],
    },
    ar: {
      heading: 'كيف تحوّل PDF إلى PowerPoint',
      intro:
        'حوّل ملف PDF إلى عرض PowerPoint ‏(.pptx) يمكنك عرضه وإعادة ترتيبه وإضافة شرائح إليه. تصبح كل صفحة شريحة مستقلة، ويُنسخ نص الصفحة إلى ملاحظات المتحدث.',
      steps: [
        ['أضف ملف PDF', 'اسحب الملف إلى المربع، أو انقر لاختياره من جهازك.'],
        ['حوّل الملف', 'انقر على «تحويل إلى PowerPoint». تُرسم كل صفحة كصورة شريحة واضحة.'],
        ['راجع الشرائح', 'تأكد من معاينة الشرائح أن جميع الصفحات موجودة.'],
        ['نزّل ملف ‎.pptx', 'احفظ الملف وافتحه في PowerPoint أو Keynote أو Google Slides.'],
      ],
      tipsHeading: 'معلومات مفيدة',
      tips: [
        'تحافظ الشرائح على شكل ملف PDF تماماً، بما في ذلك الخطوط والرسوم البيانية والنص العربي، لأن كل صفحة توضع كصورة.',
        'بما أن الشرائح صور، يمكنك التعديل بإضافة مربعات نص أو أشكال فوقها بدلاً من تغيير النص الأصلي.',
        'تحتاج تعديل النص بحرية؟ استخدم أداة PDF إلى Word.',
      ],
    },
  },
  '/heic-to-pdf': {
    related: ['/image-to-pdf', '/merge', '/compress', '/pdf-to-images'],
    en: {
      heading: 'How to convert HEIC photos to PDF',
      intro:
        'iPhones save photos as HEIC, which many websites and Windows apps won\'t accept. Convert them to a PDF (or to JPG/PNG) right in your browser — handy for documents you photographed with your phone.',
      steps: [
        ['Add your HEIC photos', 'Drop one or more .heic or .heif files into the box, or click to choose them.'],
        ['Choose the output', 'Pick PDF to combine all photos into one document, or JPG / PNG to get separate images.'],
        ['Convert', 'Click Convert. Each photo becomes one page in the PDF, in the order you added them.'],
        ['Download', 'Save the PDF or the converted images to your device.'],
      ],
      tipsHeading: 'Good to know',
      tips: [
        'Photographed an ID, contract or receipt? Converting to PDF makes it easy to upload to forms that only accept PDF.',
        'Phone photos are large. If the PDF is over an upload limit, run it through Compress PDF.',
        'To stop iPhone saving HEIC in future: Settings → Camera → Formats → Most Compatible.',
      ],
    },
    ar: {
      heading: 'كيف تحوّل صور HEIC إلى PDF',
      intro:
        'يحفظ الآيفون الصور بصيغة HEIC التي لا تقبلها كثير من المواقع وبرامج ويندوز. حوّلها إلى PDF (أو JPG/PNG) داخل متصفحك مباشرة — مفيد للمستندات التي صوّرتها بجوالك.',
      steps: [
        ['أضف صور HEIC', 'اسحب صورة أو أكثر بصيغة ‎.heic أو ‎.heif إلى المربع، أو انقر لاختيارها.'],
        ['اختر الصيغة', 'اختر PDF لجمع كل الصور في مستند واحد، أو JPG / PNG للحصول على صور منفصلة.'],
        ['حوّل', 'انقر على «تحويل». تصبح كل صورة صفحة في ملف PDF بالترتيب الذي أضفتها به.'],
        ['نزّل الملف', 'احفظ ملف PDF أو الصور المحوّلة على جهازك.'],
      ],
      tipsHeading: 'معلومات مفيدة',
      tips: [
        'صوّرت هوية أو عقداً أو إيصالاً؟ التحويل إلى PDF يسهّل رفعه في النماذج التي تقبل PDF فقط.',
        'صور الجوال كبيرة الحجم. إذا تجاوز الملف حد الرفع، استخدم أداة ضغط PDF.',
        'لتجنّب صيغة HEIC مستقبلاً في الآيفون: الإعدادات ← الكاميرا ← التنسيقات ← الأكثر توافقاً.',
      ],
    },
  },
  '/unlock-pdf': {
    related: ['/encrypt', '/merge', '/compress', '/pdf-to-word'],
    en: {
      heading: 'How to unlock a PDF',
      intro:
        'Remove the restrictions that stop you printing, copying or editing a PDF, or remove the open password from a file you already have the password for. Everything happens in your browser, so the document and password are never uploaded.',
      steps: [
        ['Add the locked PDF', 'Drop the PDF into the box, or click to choose it from your device.'],
        ['Click Unlock PDF', 'Print, copy and edit restrictions are removed straight away.'],
        ['Enter the password if asked', 'If the PDF needs a password to open, type it in and click Unlock again.'],
        ['Download', 'Save the unlocked copy. It opens without a password and has no restrictions.'],
      ],
      tipsHeading: 'Good to know',
      tips: [
        'Only unlock documents you own or have permission to use.',
        'This tool does not guess or crack passwords. For a PDF that asks for a password to open, you need to know it.',
        'Useful for bank statements and payslips that arrive password-protected and must be uploaded to another site.',
      ],
    },
    ar: {
      heading: 'كيف تفك قفل ملف PDF',
      intro:
        'أزل القيود التي تمنع طباعة ملف PDF أو نسخ محتواه أو تعديله، أو أزل كلمة مرور الفتح من ملف تعرف كلمة مروره. تتم العملية داخل متصفحك، فلا يُرفع المستند ولا كلمة المرور.',
      steps: [
        ['أضف ملف PDF المقفل', 'اسحب الملف إلى المربع، أو انقر لاختياره من جهازك.'],
        ['انقر على «فك القفل»', 'تُزال قيود الطباعة والنسخ والتعديل فوراً.'],
        ['أدخل كلمة المرور عند الطلب', 'إذا كان الملف يحتاج كلمة مرور للفتح، اكتبها ثم انقر على فك القفل مرة أخرى.'],
        ['نزّل الملف', 'احفظ النسخة المفتوحة، فهي تُفتح بدون كلمة مرور وبدون قيود.'],
      ],
      tipsHeading: 'معلومات مفيدة',
      tips: [
        'افتح فقط المستندات التي تملكها أو لديك إذن باستخدامها.',
        'الأداة لا تخمّن كلمات المرور ولا تكسرها. للملفات التي تطلب كلمة مرور للفتح يجب أن تعرفها.',
        'مفيدة لكشوف الحسابات البنكية ومسيرات الرواتب التي تصل محمية بكلمة مرور وتحتاج رفعها في موقع آخر.',
      ],
    },
  },
  '/pdf-redact': {
    related: ['/pdf-signature', '/compress', '/merge', '/unlock-pdf'],
    en: {
      heading: 'How to redact a PDF',
      intro:
        'Black out names, ID numbers, account numbers or salaries before you share a document. Redacted pages are rebuilt as flat images, so the hidden text is removed from the file — not just covered with a box that can be copied from.',
      steps: [
        ['Add your PDF', 'Drop the PDF into the box. Each page appears as a preview.'],
        ['Draw boxes', 'Drag over anything you want hidden. Use the arrows to move between pages; Undo removes the last box.'],
        ['Download', 'Click Download Redacted PDF. Pages with boxes are flattened, other pages stay as they were.'],
        ['Double-check', 'Open the file and try selecting text in the blacked-out areas — nothing should copy.'],
      ],
      tipsHeading: 'Good to know',
      tips: [
        'Redacted pages become images, so their remaining text can no longer be searched or selected. Other pages keep their text.',
        'Draw boxes slightly larger than the text so no edges of letters show.',
        'Document title and author details are cleared too, since they can contain names.',
      ],
    },
    ar: {
      heading: 'كيف تحجب معلومات في ملف PDF',
      intro:
        'اطمس الأسماء وأرقام الهوية وأرقام الحسابات أو الرواتب قبل مشاركة المستند. تُعاد بناء الصفحات المحجوبة كصور مسطّحة، فيُحذف النص المخفي من الملف فعلياً — وليس مجرد مربع أسود يمكن النسخ من تحته.',
      steps: [
        ['أضف ملف PDF', 'اسحب الملف إلى المربع، وستظهر كل صفحة كمعاينة.'],
        ['ارسم المربعات', 'اسحب فوق أي جزء تريد إخفاءه. استخدم الأسهم للتنقل بين الصفحات، وزر التراجع لحذف آخر مربع.'],
        ['نزّل الملف', 'انقر على تنزيل الملف المحجوب. تُسطّح الصفحات التي تحتوي مربعات، وتبقى الصفحات الأخرى كما هي.'],
        ['تحقّق', 'افتح الملف وحاول تحديد النص في المناطق السوداء — يجب ألا يُنسخ شيء.'],
      ],
      tipsHeading: 'معلومات مفيدة',
      tips: [
        'الصفحات المحجوبة تصبح صوراً، فلا يمكن البحث في نصها أو تحديده بعد ذلك. أما الصفحات الأخرى فتحتفظ بنصها.',
        'ارسم المربعات أكبر قليلاً من النص حتى لا تظهر أطراف الحروف.',
        'يتم أيضاً مسح عنوان المستند واسم المؤلف لأنها قد تحتوي على أسماء.',
      ],
    },
  },
  '/crop-pages': {
    related: ['/rotate', '/split', '/delete-pages', '/compress'],
    en: {
      heading: 'How to crop PDF pages',
      intro:
        'Trim white margins, scanner borders or headers and footers from every page of a PDF. Set how much to cut from each side and the tool applies it to all pages in your browser.',
      steps: [
        ['Add your PDF', 'Drop the PDF into the box, or click to choose it.'],
        ['Set the margins', 'Enter how much to remove from the top, right, bottom and left, in points (72 points = 1 inch ≈ 2.5 cm).'],
        ['Crop', 'Click Crop. The same margins are trimmed from every page.'],
        ['Download', 'Check the summary and save the cropped PDF.'],
      ],
      tipsHeading: 'Good to know',
      tips: [
        'Start small (20–40 points) and increase if needed. Cropping too much can cut into the content.',
        'Cropping hides the trimmed area rather than deleting it, so the file size usually stays about the same. Use Compress PDF to make it smaller.',
        'Pages scanned sideways? Rotate PDF first, then crop.',
      ],
    },
    ar: {
      heading: 'كيف تقص صفحات PDF',
      intro:
        'أزل الهوامش البيضاء أو حواف الماسح الضوئي أو الترويسة والتذييل من جميع صفحات ملف PDF. حدّد مقدار القص من كل جانب وستطبّقه الأداة على كل الصفحات داخل متصفحك.',
      steps: [
        ['أضف ملف PDF', 'اسحب الملف إلى المربع، أو انقر لاختياره.'],
        ['حدّد الهوامش', 'أدخل مقدار القص من الأعلى واليمين والأسفل واليسار بالنقاط (72 نقطة = 1 إنش ≈ 2.5 سم).'],
        ['قص', 'انقر على «قص». تُقص نفس الهوامش من كل الصفحات.'],
        ['نزّل الملف', 'راجع الملخص واحفظ ملف PDF بعد القص.'],
      ],
      tipsHeading: 'معلومات مفيدة',
      tips: [
        'ابدأ بقيمة صغيرة (20–40 نقطة) وزدها عند الحاجة. القص الزائد قد يقطع جزءاً من المحتوى.',
        'القص يخفي المنطقة المقصوصة ولا يحذفها، لذلك يبقى حجم الملف تقريباً كما هو. استخدم ضغط PDF لتصغيره.',
        'الصفحات ممسوحة بالعرض؟ استخدم تدوير PDF أولاً ثم قص.',
      ],
    },
  },
  '/flatten': {
    related: ['/pdf-form-filler', '/pdf-signature', '/compress', '/merge'],
    en: {
      heading: 'How to flatten a PDF',
      intro:
        'Flattening turns filled-in form fields into ordinary page content, so the answers can no longer be changed and they look the same in every PDF viewer. Do it before you send a completed form or signed document.',
      steps: [
        ['Add your PDF', 'Drop the filled-in PDF into the box, or click to choose it.'],
        ['Click Flatten PDF', 'Form fields are burned into the pages and the editable fields are removed.'],
        ['Check the preview', 'Make sure your typed answers are still visible on the pages.'],
        ['Download', 'Save the flattened copy and send that one.'],
      ],
      tipsHeading: 'Good to know',
      tips: [
        'Keep the original too, in case you need to change an answer later.',
        'Some apps hide form answers when printing or show them differently. A flattened PDF looks identical everywhere.',
        'Fill the form first with PDF Form Filler, then flatten it.',
      ],
    },
    ar: {
      heading: 'كيف تسطّح ملف PDF',
      intro:
        'التسطيح يحوّل حقول النموذج المعبّأة إلى محتوى عادي في الصفحة، فلا يمكن تغيير الإجابات بعد ذلك وتظهر بنفس الشكل في أي برنامج. قم به قبل إرسال نموذج مكتمل أو مستند موقّع.',
      steps: [
        ['أضف ملف PDF', 'اسحب ملف PDF المعبّأ إلى المربع، أو انقر لاختياره.'],
        ['انقر على «تسطيح PDF»', 'تُدمج حقول النموذج في الصفحات وتُزال الحقول القابلة للتعديل.'],
        ['راجع المعاينة', 'تأكد أن إجاباتك المكتوبة ما زالت ظاهرة في الصفحات.'],
        ['نزّل الملف', 'احفظ النسخة المسطّحة وأرسلها.'],
      ],
      tipsHeading: 'معلومات مفيدة',
      tips: [
        'احتفظ بالملف الأصلي أيضاً في حال احتجت تعديل إجابة لاحقاً.',
        'بعض البرامج تُخفي إجابات النماذج عند الطباعة أو تعرضها بشكل مختلف، أما الملف المسطّح فيظهر بنفس الشكل في كل مكان.',
        'عبّئ النموذج أولاً بأداة تعبئة النماذج، ثم سطّحه.',
      ],
    },
  },
  '/compare-pdf': {
    related: ['/pdf-to-word', '/ocr-pdf', '/merge', '/split'],
    en: {
      heading: 'How to compare two PDFs',
      intro:
        'Check what changed between two versions of a contract, quote or report. The tool compares the text of both files page by page and shows a similarity score plus the pages that were added, removed or changed.',
      steps: [
        ['Add the original', 'Drop the first (older) version into File 1.'],
        ['Add the new version', 'Drop the updated version into File 2.'],
        ['Compare', 'Click Compare to see the similarity percentage and a list of differences by page.'],
        ['Review the changes', 'Open the changed pages in both files and read the highlighted text side by side.'],
      ],
      tipsHeading: 'Good to know',
      tips: [
        'The comparison uses the text inside the PDFs. Scanned pages have no text — run them through OCR PDF first.',
        'Layout, colour and image changes are not detected; only text differences are.',
        'Both files stay on your device, which matters for contracts and price quotes.',
      ],
    },
    ar: {
      heading: 'كيف تقارن بين ملفي PDF',
      intro:
        'اعرف ما الذي تغيّر بين نسختين من عقد أو عرض سعر أو تقرير. تقارن الأداة نص الملفين صفحة بصفحة وتعرض نسبة التشابه والصفحات التي أُضيفت أو حُذفت أو تغيّرت.',
      steps: [
        ['أضف النسخة الأصلية', 'اسحب النسخة الأولى (الأقدم) إلى «الملف 1».'],
        ['أضف النسخة الجديدة', 'اسحب النسخة المحدّثة إلى «الملف 2».'],
        ['قارن', 'انقر على «مقارنة» لرؤية نسبة التشابه وقائمة الاختلافات حسب الصفحة.'],
        ['راجع التغييرات', 'افتح الصفحات المتغيّرة في الملفين واقرأ النص جنباً إلى جنب.'],
      ],
      tipsHeading: 'معلومات مفيدة',
      tips: [
        'تعتمد المقارنة على النص داخل الملفات. الصفحات الممسوحة ضوئياً لا تحتوي نصاً، فاستخدم OCR أولاً.',
        'لا يتم اكتشاف تغييرات التنسيق أو الألوان أو الصور، بل اختلافات النص فقط.',
        'يبقى الملفان على جهازك، وهذا مهم للعقود وعروض الأسعار.',
      ],
    },
  },
};

/** Short tool names for "Related tools" links. */
export const toolLinkNames: Record<string, { en: string; ar: string }> = {
  '/merge': { en: 'Merge PDF', ar: 'دمج PDF' },
  '/compress': { en: 'Compress PDF', ar: 'ضغط PDF' },
  '/pdf-to-word': { en: 'PDF to Word', ar: 'PDF إلى Word' },
  '/word-to-pdf': { en: 'Word to PDF', ar: 'Word إلى PDF' },
  '/split': { en: 'Split PDF', ar: 'تقسيم PDF' },
  '/image-to-pdf': { en: 'JPG to PDF', ar: 'صور إلى PDF' },
  '/pdf-to-images': { en: 'PDF to JPG', ar: 'PDF إلى صور' },
  '/ocr-pdf': { en: 'OCR PDF', ar: 'استخراج النص OCR' },
  '/pdf-signature': { en: 'Sign PDF', ar: 'توقيع PDF' },
  '/rotate': { en: 'Rotate PDF', ar: 'تدوير PDF' },
  '/pdf-to-excel': { en: 'PDF to Excel', ar: 'PDF إلى Excel' },
  '/pdf-to-powerpoint': { en: 'PDF to PowerPoint', ar: 'PDF إلى PowerPoint' },
  '/heic-to-pdf': { en: 'HEIC to PDF', ar: 'HEIC إلى PDF' },
  '/unlock-pdf': { en: 'Unlock PDF', ar: 'فك قفل PDF' },
  '/pdf-redact': { en: 'Redact PDF', ar: 'حجب معلومات PDF' },
  '/crop-pages': { en: 'Crop PDF', ar: 'قص صفحات PDF' },
  '/flatten': { en: 'Flatten PDF', ar: 'تسطيح PDF' },
  '/compare-pdf': { en: 'Compare PDF', ar: 'مقارنة ملفات PDF' },
  '/encrypt': { en: 'Protect PDF', ar: 'حماية PDF' },
  '/delete-pages': { en: 'Delete pages', ar: 'حذف صفحات' },
  '/pdf-form-filler': { en: 'PDF Form Filler', ar: 'تعبئة نماذج PDF' },
};
