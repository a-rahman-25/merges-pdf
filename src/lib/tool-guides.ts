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
};
