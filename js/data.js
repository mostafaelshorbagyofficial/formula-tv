/* ==========================================================================
   THE FORMULA | التركيبة — Centralized Bilingual Content Repository (AR / EN)
   100% strict bilingual coverage for all 17 sections, UI controls & metadata
   ========================================================================== */

window.FORMULA_DATA = {
  sectionsMeta: [
    { id: "sec-00", num: "00", ar: "الافتتاحية السينمائية", en: "Cinematic Opening" },
    { id: "sec-01", num: "01", ar: "تقديم المشروع", en: "Project Introduction" },
    { id: "sec-02", num: "02", ar: "الفكرة الكبرى", en: "The Big Idea" },
    { id: "sec-03", num: "03", ar: "مقدّم البرنامج", en: "The Presenter" },
    { id: "sec-04", num: "04", ar: "معمل التركيبة", en: "The Formula Lab" },
    { id: "sec-05", num: "05", ar: "البناء الدرامي للحلقة", en: "Episode Story Structure" },
    { id: "sec-06", num: "06", ar: "الفقرات الثابتة", en: "Recurring Segments" },
    { id: "sec-07", num: "07", ar: "الموسم الأول — ١٢ حلقة", en: "Season One — 12 Episodes" },
    { id: "sec-08", num: "08", ar: "الهوية البصرية والإخراج", en: "Visual Identity & Direction" },
    { id: "sec-09", num: "09", ar: "الجمهور المستهدف", en: "Target Audience" },
    { id: "sec-10", num: "10", ar: "الامتداد الرقمي", en: "Digital Extension" },
    { id: "sec-11", num: "11", ar: "المسؤولية التحريرية", en: "Editorial Responsibility" },
    { id: "sec-12", num: "12", ar: "التصور الإنتاجي", en: "Production Concept" },
    { id: "sec-13", num: "13", ar: "لماذا التركيبة؟", en: "Why THE FORMULA?" },
    { id: "sec-14", num: "14", ar: "لماذا التلفزيون العربي؟", en: "Why Al Araby Television?" },
    { id: "sec-15", num: "15", ar: "كلمة برو ميديا", en: "ProMedia Statement" },
    { id: "sec-16", num: "16", ar: "الختام السينمائي", en: "Final Cinematic Closing" }
  ],

  studioZones: [
    {
      id: "zone-a",
      code: { ar: "المنطقة أ", en: "ZONE A" },
      title: { ar: "مكتب القضايا", en: "The Case Desk" },
      image: "assets/studio/studio-case-desk.jpg",
      caption: {
        ar: "مكتب القضايا — نقطة انطلاق كل حلقة حيث يُفتح ملف القضية وتُعرض العينات الأولى",
        en: "The Case Desk — Where every episode opens its investigation dossier and first physical artifacts"
      },
      desc: {
        ar: "مساحة تقديم سينمائية دافئة يبدأ منها د. أحمد الشافعي كل حلقة بطرح السؤال الرئيسي، محاطاً بملفات القضية وعينات المنتجات اليومية وشاشة تحليل مائلة.",
        en: "A warm, cinematic presenter workspace where Dr. Ahmed El Shafei launches every episode's central question surrounded by dossiers, everyday product samples, and a precision display."
      },
      features: {
        ar: [
          "مكتب منحوت من خشب الجوز المدخّن وتطعيمات النحاس المصقول",
          "ملفات تحقيق وعينات مادية منتقاة بعناية لكل موضوع",
          "إضاءة سينمائية دافئة مع خط ضوئي أزرق علمي خافت",
          "خلفية بصرية مميزة ترسّخ هوية معمل التركيبة من اللحظة الأولى"
        ],
        en: [
          "Sculpted smoked-walnut and matte-charcoal desk with brushed brass inlays",
          "Curated case dossiers and tactile everyday product samples",
          "Warm tungsten documentary key lighting paired with subtle scientific cyan rim accents",
          "Instantly recognizable Formula architectural backdrop"
        ]
      }
    },
    {
      id: "zone-b",
      code: { ar: "المنطقة ب", en: "ZONE B" },
      title: { ar: "طاولة التفكيك", en: "The Dissection Table" },
      image: "assets/studio/studio-dissection-table.jpg",
      caption: {
        ar: "طاولة التفكيك — قلب التحقيق البصري والعروض العلمية الآمنة تحت إضاءة وكاميرا علوية",
        en: "The Dissection Table — The central visual investigation island with overhead macro cinematography"
      },
      desc: {
        ar: "المحور المركزي للتحقيق داخل الأستوديو: طاولة عمل تفاعلية فسيحة من حجر البازلت والزجاج المضاء لفحص المكونات وقراءة الملصقات وإجراء التجارب التوضيحية الآمنة.",
        en: "The investigative heart of the studio: a spacious basalt-and-backlit-glass worktable engineered for ingredient inspection, label comparisons, and safe visual demonstrations."
      },
      features: {
        ar: [
          "سطح زجاجي مضاء بشبكة تحليل بصرية دقيقة وعدسات تكبير",
          "هيكل إضاءة علوي معلق مزود بذراع كاميرا ماكرو للتصوير الرأسي",
          "مناطق عرض منظمة للعينات بجمالية متحفية غير سريرية",
          "تكوين بصري مدروس يتيح حركة كاميرا سلسة بزاوية ٣٦٠ درجة"
        ],
        en: [
          "Backlit glass inspection surface with precision optical tools and magnifiers",
          "Suspended overhead lighting rig with dedicated top-down macro camera arm",
          "Museum-grade specimen presentation free of sterile hospital clichés",
          "Camera-friendly island choreography supporting 360-degree visual storytelling"
        ]
      }
    },
    {
      id: "zone-c",
      code: { ar: "المنطقة ج", en: "ZONE C" },
      title: { ar: "جدار الحكايات", en: "The Story Wall" },
      image: "assets/studio/studio-story-wall.jpg",
      caption: {
        ar: "جدار الحكايات — جدار بصري مقوّس يدمج الشاشات الرقمية بالصور التاريخية والرسوم العلمية التوضيحية",
        en: "The Story Wall — A sweeping curved visual wall uniting archival imagery, timelines, and illustrative science graphics"
      },
      desc: {
        ar: "جدار سردي ضخم يجمع بين الشاشات السينمائية والوثائق الأرشيفية والصور التاريخية والرسوم العلمية التوضيحية لربط الماضي بالحاضر في كل قضية.",
        en: "A monumental curved storytelling wall combining seamless cinematic displays, historical photography, archival references, and illustrative scientific diagrams."
      },
      features: {
        ar: [
          "شاشات عرض عالية التباين متكاملة داخل ألواح الكحلي والجوز",
          "خزائن عرض أرشيفية مضاءة للوثائق والمراجع التاريخية",
          "خطوط زمنية بصرية تربط التاريخ بالعلم والسلوك الإنساني",
          "قابلية تغيير العالم البصري كلياً حسب موضوع كل حلقة"
        ],
        en: [
          "Seamless high-contrast LED displays integrated into navy and walnut architecture",
          "Illuminated archival shadow-boxes for historical documents and references",
          "Visual timelines connecting history, science, commerce, and human habits",
          "Rapid visual theming tailored to each episode's distinct atmosphere"
        ]
      }
    },
    {
      id: "zone-d",
      code: { ar: "المنطقة د", en: "ZONE D" },
      title: { ar: "مساحة المواجهة", en: "The Confrontation Space" },
      image: "assets/studio/studio-confrontation-space.jpg",
      caption: {
        ar: "مساحة المواجهة — فضاء حواري مريح ومتزن لاستضافة المتخصصين والخبراء",
        en: "The Confrontation Space — An intimate, balanced interview lounge for specialists and subject-matter experts"
      },
      desc: {
        ar: "مساحة حوارية أنيقة ومريحة مخصصة لمقابلة المتخصصين ومناقشة الأسئلة الشائكة بعمق وهدوء، بعيداً عن التوتر المفتعل والخطاب الوعظي.",
        en: "A refined, conversational interview lounge dedicated to engaging specialists and exploring complex questions with clarity, warmth, and multi-camera cinematic framing."
      },
      features: {
        ar: [
          "مقاعد معاصرة بتكوين زاوي يشجع على الحوار الطبيعي العميق",
          "إضاءة بورتريه وثائقية ناعمة متعددة الزوايا",
          "تغطية بكاميرتين مخصصتين للقطات المتقابلة وردود الأفعال",
          "أجواء راقية تجمع بين الدفء البصري والرصانة التحريرية"
        ],
        en: [
          "Sculptural modern seating angled for authentic, unhurried dialogue",
          "Flattering three-point documentary interview lighting",
          "Dedicated multi-camera reverse angles capturing nuanced reactions",
          "Editorial poise balancing intellectual rigor with approachable warmth"
        ]
      }
    },
    {
      id: "zone-e",
      code: { ar: "المنطقة هـ", en: "ZONE E" },
      title: { ar: "الرحلات الخارجية", en: "The Outside Journey" },
      image: "assets/studio/studio-outside-journey.svg",
      caption: {
        ar: "الرحلات الخارجية — امتداد البرنامج إلى المحامص وورش العطور والمختبرات والأسواق والمواقع التاريخية",
        en: "The Outside Journey — Extending the investigation into roasteries, perfume ateliers, labs, retail spaces, and historic sites"
      },
      desc: {
        ar: "لا يبقى البرنامج حبيس الجدران؛ بل يخرج مع د. أحمد الشافعي إلى الميدان لتتبع أصل كل منتج داخل محامص القهوة وورش العطور ومصانع الأغذية ومختبرات البحث والأسواق اليومية.",
        en: "The Formula steps beyond studio walls—following Dr. Ahmed El Shafei into coffee roasteries, perfume workshops, food facilities, retail aisles, research laboratories, and historical landmarks."
      },
      features: {
        ar: [
          "محامص القهوة وورش تركيب العطور وبيئات إنتاج الأغذية",
          "مرافق مستحضرات العناية ومختبرات الاختبار العلمية المعتمدة",
          "الأسواق اليومية والمواقع التاريخية المرتبطة بأصل الحكاية",
          "توحيد بصري ولوني يربط التصوير الخارجي بهوية معمل التركيبة"
        ],
        en: [
          "Artisanal coffee roasteries, perfume ateliers, and food production environments",
          "Cosmetic formulation spaces and verified scientific research laboratories",
          "Everyday retail aisles and historical locations tied to each object's origin",
          "Cohesive cinema color grading bridging field footage with the studio"
        ]
      }
    }
  ],

  studioDeliverables: [
    {
      num: "01",
      image: "assets/studio/studio-hero-wide.jpg",
      title: { ar: "لقطة الأستوديو البانورامية الشاملة", en: "Complete Studio Wide-Angle Hero View" },
      desc: { ar: "منظور معماري واسع يجمع المناطق الأربع في وحدة بصرية واحدة.", en: "Sweeping wide-angle architectural render uniting all four studio zones." }
    },
    {
      num: "02",
      image: "assets/studio/studio-main-perspective.jpg",
      title: { ar: "المنظور المعماري الرئيسي", en: "Main Studio Perspective" },
      desc: { ar: "زاوية ثلاثية الأبعاد تبرز العمق البصري وخزائن العينات والإضاءة.", en: "Three-quarter perspective showcasing spatial depth, vitrines, and layered lighting." }
    },
    {
      num: "03",
      image: "assets/studio/studio-case-desk.jpg",
      title: { ar: "مكتب القضايا — لقطة مقربة", en: "The Case Desk — Close-Up" },
      desc: { ar: "تفاصيل الخشب المدخن والنحاس وملفات القضية وعينات الحلقة.", en: "Detailed view of smoked walnut, brushed brass, dossiers, and episode artifacts." }
    },
    {
      num: "04",
      image: "assets/studio/studio-dissection-table.jpg",
      title: { ar: "طاولة التفكيك المركزية", en: "The Dissection Table" },
      desc: { ar: "جزيرة التحقيق المزودة بالإضاءة العلوية وكاميرا الماكرو.", en: "Central basalt investigation island under the overhead macro rig." }
    },
    {
      num: "05",
      image: "assets/studio/studio-story-wall.jpg",
      title: { ar: "جدار الحكايات المقوّس", en: "The Story Wall" },
      desc: { ar: "شاشات السرد البصري والأرشيف التاريخي والرسوم العلمية التوضيحية.", en: "Curved multi-screen storytelling wall with archival boxes and science graphics." }
    },
    {
      num: "06",
      image: "assets/studio/studio-confrontation-space.jpg",
      title: { ar: "مساحة المواجهة والحوار", en: "The Confrontation Space" },
      desc: { ar: "ركن الاستضافة الحوارية بإضاءة سينمائية دافئة متعددة الزوايا.", en: "Dedicated interview lounge with warm multi-angle documentary lighting." }
    },
    {
      num: "07",
      image: "assets/studio/studio-moodboard.svg",
      title: { ar: "لوحة الخامات والإضاءة", en: "Lighting & Material Moodboard" },
      desc: { ar: "توليفة الكحلي الصوتي والجوز والنحاس والبازلت ودرجات الإضاءة الثلاث.", en: "Acoustic navy, walnut, brass, basalt swatches and three-layer lighting signature." }
    },
    {
      num: "08",
      image: "assets/studio/studio-floor-plan.svg",
      title: { ar: "المخطط المعماري والتوزيع المكاني", en: "Architectural Floor Plan & Spatial Layout" },
      desc: { ar: "مخطط علوي يوضح انسيابية الحركة بين المناطق الأربع وممرات الكاميرات.", en: "Overhead architectural layout detailing zone flow and movement corridors." }
    },
    {
      num: "09",
      image: "assets/studio/studio-camera-plan.svg",
      title: { ar: "مخطط الكاميرات وزوايا التصوير", en: "Camera & Filming Position Concept" },
      desc: { ar: "توزيع ٥ كاميرات سينمائية مع مسار الحركة والذراع العلوية والماكرو.", en: "5-camera broadcast configuration with curved dolly track, jib, and overhead macro." }
    },
    {
      num: "10",
      image: "assets/studio/studio-identity-board.svg",
      title: { ar: "لوحة الهوية الموحدة للأستوديو", en: "Cohesive Studio Identity Board" },
      desc: { ar: "النظام البصري الكامل للألوان والخطوط والرسوم التلفزيونية.", en: "Unified brand board covering palette, geometric motifs, and bilingual typography." }
    }
  ],

  episodes: [
    {
      num: "01",
      image: "assets/episodes/ep01-coffee.jpg",
      title: { ar: "القهوة", en: "Coffee" },
      question: { ar: "مين بيشرب مين؟", en: "Who Is Drinking Whom?" },
      atmosphere: {
        ar: "دفء التحميص الداكن، بخار الصباح المضاء بالذهب، وإيقاع الطقس اليومي الذي يحكم العالم.",
        en: "Dark-roast warmth, backlit morning steam, and the global ritual governing human mornings."
      },
      opening: {
        ar: "لقطة ماكرو سينمائية لفنجان قهوة يتصاعد منه البخار ببطء فوق حجر داكن، بينما يطرح المقدم السؤال: هل نختار فنجان الصباح أم أنه يعيد برمجة يومنا؟",
        en: "A slow-motion cinema macro shot of a single espresso cup steaming on dark basalt as the presenter asks whether we choose our morning coffee—or it quietly orchestrates our day."
      },
      location: {
        ar: "محمصة قهوة حرفية، مقهى صباحي مزدحم، وطاولة التفكيك داخل معمل التركيبة.",
        en: "Artisanal coffee roastery, bustling morning café, and the Formula Lab Dissection Table."
      },
      journey: {
        ar: "من حبة البن الخضراء ودرجات التحميص، إلى رحلة الكافيين داخل الدماغ، والفرق بين اليقظة الحقيقية والاعتياد اليومي.",
        en: "From green beans and roasting chemistry to caffeine's interaction with adenosine receptors, separating genuine alertness from daily dependency."
      },
      graphics: {
        ar: "رسوم علمية توضيحية لمستقبلات الدماغ والكافيين وخريطة تاريخية لانتشار القهوة.",
        en: "Illustrative brain-caffeine receptor visualizations and a historical map of coffee's cultural migration."
      },
      closing: {
        ar: "عودة إلى فنجان القهوة نفسه في المعمل بنظرة جديدة تماماً: متعة واعية لا عادة عمياء.",
        en: "Returning to the same cup in the Lab with a transformed perspective: conscious ritual instead of autopilot habit."
      }
    },
    {
      num: "02",
      image: "assets/episodes/ep02-perfume.jpg",
      title: { ar: "العطر", en: "Perfume" },
      question: { ar: "ذاكرة في زجاجة", en: "A Memory in a Bottle" },
      atmosphere: {
        ar: "انكسارات الضوء عبر الزجاج الكريستالي والعنبر، وغموض الروائح التي تستدعي الذكريات في لحظة.",
        en: "Golden light refracting through crystal and amber flacons, evoking the instant power of scent and memory."
      },
      opening: {
        ar: "رذاذ عطر دقيق يتطاير في شعاع ضوء دافئ بالحركة البطيئة بينما يرتبط بمشهد ذكريات إنسانية متقاطعة.",
        en: "A fine mist of fragrance suspended in golden slow-motion backlight, intercut with fleeting human memories."
      },
      location: {
        ar: "ورشة تركيب عطور تقليدية ومختبر زيوت عطرية وجدار الحكايات في الأستوديو.",
        en: "Traditional perfumery atelier, fragrance formulation workshop, and the Studio Story Wall."
      },
      journey: {
        ar: "تفكيك هرم العطر (القمة، القلب، القاعدة)، ولماذا ترتبط حاسة الشم مباشرة بمراكز الذاكرة والعاطفة، وكيف تُسعّر الزجاجة الفاخرة.",
        en: "Decoding the fragrance pyramid (top, heart, base notes), why scent links directly to emotional memory, and the economics behind luxury bottles."
      },
      graphics: {
        ar: "رسوم توضيحية لهرم النوتات العطرية ومسار الإشارة الشمية نحو الذاكرة.",
        en: "Illustrative fragrance-pyramid breakdowns and olfactory-to-memory neural pathway diagrams."
      },
      closing: {
        ar: "إغلاق زجاجة العطر في إضاءة هادئة: ما نشتريه ليس مجرد رائحة، بل قصة نريد أن يتذكرها الآخرون.",
        en: "Capping a crystal bottle in soft studio light: we never buy scent alone—we buy the memory we leave behind."
      }
    },
    {
      num: "03",
      image: "assets/episodes/ep03-sugar.jpg",
      title: { ar: "السكر", en: "Sugar" },
      question: { ar: "الحلو اللي مش دايماً حلو", en: "The Sweet That Isn't Always Sweet" },
      atmosphere: {
        ar: "بلورات لامعة كالألماس تحت إضاءة تحقيقية حادة تكشف التناقض بين الجاذبية والواقع الغذائي.",
        en: "Diamond-sharp crystals under crisp investigative lighting revealing the tension between allure and food science."
      },
      opening: {
        ar: "لقطة ماكرو لحبيبات سكر تتساقط كالثلج المضيء قبل أن تتكشف قائمة مكونات مخفية على عبوة يومية.",
        en: "Macro cinematography of glistening sugar crystals cascading like light snow before cutting to hidden ingredient names on everyday packaging."
      },
      location: {
        ar: "ممرات السوبرماركت، منشأة صناعات غذائية، وطاولة التفكيك لمقارنة الملصقات الغذائية.",
        en: "Retail supermarket aisles, food production facility, and the Dissection Table for label comparisons."
      },
      journey: {
        ar: "تتبع الأسماء الخفية للسكر في الأغذية المصنّعة، ولماذا يحب الدماغ الطعم الحلو، وكيف نقرأ الملصق الغذائي بذكاء دون هوس.",
        en: "Uncovering hidden sugar aliases in packaged foods, exploring the brain's reward response, and learning practical label literacy without fear-mongering."
      },
      graphics: {
        ar: "مقارنات بصرية لكميات السكر المضاف ورسوم توضيحية للاستجابة الحيوية.",
        en: "Visual sugar-content comparisons across everyday items and illustrative metabolic response graphics."
      },
      closing: {
        ar: "ميزان بصري بين المتعة والوعي: المعرفة تحوّل الخوف إلى اختيار متوازن.",
        en: "A visual balance between pleasure and awareness: clarity turns food anxiety into informed choice."
      }
    },
    {
      num: "04",
      image: "assets/episodes/ep04-beauty.jpg",
      title: { ar: "الجمال", en: "Beauty" },
      question: { ar: "مين حدد إن ده حلو؟", en: "Who Decided This Is Beautiful?" },
      atmosphere: {
        ar: "إضاءة تحريرية راقية تمزج بين ملمس مستحضرات العناية وزوايا النظر التاريخية والثقافية.",
        en: "High-editorial lighting blending luminous cosmetic textures with shifting historical and cultural lenses."
      },
      opening: {
        ar: "ملمس كريمي لؤلؤي وقطرات سيروم ذهبية في لقطة فنية، تتحول إلى تساؤل عن معايير الجمال عبر العصور.",
        en: "Pearlescent cream ribbons and amber serum drops in editorial slow motion, pivoting into how beauty standards are invented."
      },
      location: {
        ar: "مختبر تركيب مستحضرات عناية، أرشيف إعلانات تاريخية، ومساحة المواجهة في الأستوديو.",
        en: "Cosmetic formulation studio, historical advertising archive, and the Studio Confrontation Space."
      },
      journey: {
        ar: "كيف تغيّر مفهوم الجمال تاريخياً؟ وما الفرق بين التركيبة العلمية الفعالة والوعد التسويقي البرّاق في صناعة التجميل الحديثة؟",
        en: "How beauty standards evolved across eras, and how to separate active formulation science from glossy cosmetic marketing."
      },
      graphics: {
        ar: "خط زمني بصري لمعايير الجمال ورسوم توضيحية لطبقات البشرة والمكونات الفعالة.",
        en: "Historical beauty timeline paired with illustrative skin-barrier and active-ingredient graphics."
      },
      closing: {
        ar: "انعكاس ضوئي نقي على مرآة المعمل: الجمال وعي وهوية، لا قالب إعلاني واحد.",
        en: "A calm reflection in the Lab mirror: beauty is identity and care, never a single commercial template."
      }
    },
    {
      num: "05",
      image: "assets/episodes/ep05-energy.svg",
      title: { ar: "الطاقة", en: "Energy" },
      question: { ar: "منين بنجيب النشاط؟", en: "Where Do We Really Get Our Drive?" },
      atmosphere: {
        ar: "تباين حاد بين برودة عبوات الطاقة وحرارة الإيقاع البيولوجي وضوء النهار والليل.",
        en: "High-contrast visual tension between chilled stimulants, warm circadian light, and human vitality."
      },
      opening: {
        ar: "صوت فتح عبوة طاقة باردة في مواجهة إيقاع ساعة بيولوجية مضيئة داخل لقطة سينمائية متسارعة.",
        en: "The crisp snap of a chilled energy can contrasted against a glowing circadian rhythm pulse in time-lapse cinematography."
      },
      location: {
        ar: "شوارع المدينة عند الفجر والليل، مختبر تغذية، وطاولة التفكيك داخل الأستوديو.",
        en: "City rhythms from dawn to midnight, nutrition consultation space, and the Dissection Table."
      },
      journey: {
        ar: "مقارنة بين مشروبات الطاقة والقهوة والنوم والتغذية: هل تمنحنا المنبهات طاقة حقيقية أم تؤجّل الإرهاق فقط؟",
        en: "Comparing energy drinks, coffee, sleep, and daily routines: do stimulants create energy or merely borrow it from tomorrow?"
      },
      graphics: {
        ar: "رسوم توضيحية لمنحنى اليقظة اليومي ومحتوى الكافيين والسكر في المشروبات الشائعة.",
        en: "Illustrative circadian alertness curves alongside caffeine and sugar comparisons."
      },
      closing: {
        ar: "ضوء فجر هادئ يغمر الأستوديو: الطاقة المستدامة تُبنى بإيقاع الجسم لا بالاندفاع المؤقت.",
        en: "Soft dawn light washing across the studio: sustainable vitality is built with biology, not quick spikes."
      }
    },
    {
      num: "06",
      image: "assets/episodes/ep06-vitamins.jpg",
      title: { ar: "الفيتامينات", en: "Vitamins" },
      question: { ar: "هل كلنا محتاجين مكملات؟", en: "Do We All Need Supplements?" },
      atmosphere: {
        ar: "زجاجات عنبرية دافئة وكبسولات ذهبية شفافة في مواجهة ثمار طبيعية طازجة على حجر داكن.",
        en: "Warm amber apothecary bottles and translucent golden capsules contrasted with raw whole-food botanicals."
      },
      opening: {
        ar: "صف من عبوات المكملات الحديثة في لقطة منظمة يقابلها طبق طعام بسيط، مع سؤال مباشر للمشاهد.",
        en: "A sleek row of amber supplement bottles contrasted with a single fresh botanical spread, sparking the episode's core question."
      },
      location: {
        ar: "صيدلية ومتجر مكملات، جلسة استشارة تغذوية متخصصة، وطاولة التفكيك.",
        en: "Modern wellness retail aisle, specialist nutrition consultation, and the Dissection Table."
      },
      journey: {
        ar: "كيف تحوّلت الفيتامينات إلى صناعة عالمية ضخمة؟ متى يكون المكمل ضرورة طبية موجهة، ومتى يصبح مجرد طمأنينة تجارية؟",
        en: "How vitamins grew into a multi-billion industry—distinguishing clinically guided supplementation from trend-driven pill routines."
      },
      graphics: {
        ar: "رسوم توضيحية لامتصاص الفيتامينات الذائبة في الماء والدهون وقراءة الجرعات اليومية.",
        en: "Illustrative absorption diagrams for water- vs. fat-soluble vitamins and label-reading callouts."
      },
      closing: {
        ar: "رسالة تحريرية واضحة: المكمل أداة دقيقة بإشراف متخصص، وليس بديلاً عن نمط الحياة.",
        en: "A clear editorial takeaway: supplements are precision tools guided by specialists, never shortcuts for nutrition."
      }
    },
    {
      num: "07",
      image: "assets/episodes/ep07-sleep.jpg",
      title: { ar: "النوم", en: "Sleep" },
      question: { ar: "ماذا يحدث عندما نغلق أعيننا؟", en: "What Happens When We Close Our Eyes?" },
      atmosphere: {
        ar: "سكون ليلي سينمائي، ضوء قمر هادئ، ووهج أزرق خافت لشاشة هاتف في مواجهة موجات الدماغ الليلية.",
        en: "Serene midnight cinematography, moonlight, and a glowing phone screen set against illustrative neural rest waves."
      },
      opening: {
        ar: "غرفة نوم هادئة منتصف الليل يضيء فيها وهج هاتف واحد، ثم نغوص بصرياً فيما يفعله الدماغ أثناء النوم.",
        en: "A quiet midnight bedroom lit by a single phone screen, dissolving visually into the active nocturnal world of the resting brain."
      },
      location: {
        ar: "موقع تصوير ليلي منزلي، مركز دراسات نوم متخصص، وجدار الحكايات في الأستوديو.",
        en: "Atmospheric nighttime bedroom set, sleep research environment, and the Studio Story Wall."
      },
      journey: {
        ar: "مراحل النوم العميق والأحلام، وتأثير الشاشات والإضاءة الحديثة على الساعة البيولوجية، ولماذا يُعد النوم عملية صيانة حيوية لا وقتاً ضائعاً.",
        en: "Exploring sleep architecture, REM cycles, modern screen exposure, and why sleep is active biological restoration rather than lost time."
      },
      graphics: {
        ar: "تصور ثلاثي الأبعاد توضيحي لمراحل النوم وموجات الدماغ (لأغراض الشرح المعرفي فقط).",
        en: "Illustrative 3D visualizations of sleep stages and circadian light cues (strictly educational, non-diagnostic)."
      },
      closing: {
        ar: "إطفاء ضوء الهاتف في هدوء: الليل هو المختبر الصامت الذي يعيد بناء يومنا القادم.",
        en: "Turning off the bedside glow: night is the quiet laboratory that rebuilds tomorrow."
      }
    },
    {
      num: "08",
      image: "assets/episodes/ep08-hygiene.svg",
      title: { ar: "النظافة", en: "Hygiene" },
      question: { ar: "هل كل ما ينظف يطهر؟", en: "Does Everything That Cleans Truly Disinfect?" },
      atmosphere: {
        ar: "فقاعات شفافة متلألئة وصابون حرفي وأدوات منزلية تحت إضاءة علمية فائقة النقاء.",
        en: "Iridescent soap bubbles, sculpted cleansing bars, and household chemistry under crisp scientific studio light."
      },
      opening: {
        ar: "فقاعة صابون معلّقة في الهواء تنعكس عليها ألوان الطيف، تفتح الباب للفرق بين التنظيف والتطهير والتعقيم.",
        en: "A single iridescent soap bubble hovering in dark studio air, opening the distinction between cleaning, sanitizing, and disinfecting."
      },
      location: {
        ar: "ورشة صناعة صابون، بيئة منزلية يومية، ومختبر عروض آمنة بإشراف متخصص.",
        en: "Artisanal soap workshop, everyday home environment, and safe specialist-supervised lab demonstrations."
      },
      journey: {
        ar: "كيف يلتقط الصابون الدهون والأوساخ؟ ولماذا قد تضر المبالغة في المطهرات أكثر مما تنفع؟",
        en: "How soap molecules lift oils and grime, why over-sanitizing can backfire, and smart everyday household hygiene."
      },
      graphics: {
        ar: "رسوم توضيحية لآلية عمل جزيئات الصابون والفارق العلمي بين التنظيف والتطهير.",
        en: "Illustrative micelle-action animations and clear visual distinctions between cleaning and disinfection."
      },
      closing: {
        ar: "ماء وصابون وبساطة علمية: الفهم السليم يغنينا عن الهوس الكيميائي.",
        en: "Simple chemistry over chemical anxiety: understanding how cleaning works protects both home and health."
      }
    },
    {
      num: "09",
      image: "assets/episodes/ep09-magic-promise.svg",
      title: { ar: "الوعد السحري", en: "The Magic Promise" },
      question: { ar: "هل هناك منتج يغير حياتك؟", en: "Can One Product Really Change Your Life?" },
      atmosphere: {
        ar: "بؤرة ضوء إعلانية لامعة محاطة بعدسة تحقيق تفكك لغة الإغراء والتسويق التجاري.",
        en: "A dazzling commercial spotlight ringed by an investigative reticle dissecting modern advertising illusions."
      },
      opening: {
        ar: "عبوة ذهبية بلا اسم تدور تحت إضاءة إعلانية مبهرة، قبل أن تتبدل الإضاءة فجأة إلى إضاءة التحقيق الواقعية.",
        en: "An unbranded golden bottle spinning under dazzling commercial lighting before a sudden snap into stark investigative light."
      },
      location: {
        ar: "أستوديو تصوير إعلاني، جدار الحكايات لتحليل الحملات، ومساحة المواجهة مع خبير سلوك مستهلك.",
        en: "Commercial ad set, Story Wall media-analysis board, and Confrontation Space with consumer psychology experts."
      },
      journey: {
        ar: "تفكيك الحيل البصرية واللغوية في الإعلانات التجارية، وسيكولوجية الوعد السريع، وكيف يميز المشاهد بين الدليل العلمي والشعار التسويقي.",
        en: "Deconstructing visual and verbal tricks in commercial ads, the psychology of instant-fix promises, and spotting evidence vs. hype."
      },
      graphics: {
        ar: "تحليل بصري لعناصر الإعلان التجاري ومقارنة بين الادعاء الترويجي والحقيقة العلمية.",
        en: "Visual anatomy of a commercial claim contrasting promotional buzzwords with scientific standards."
      },
      closing: {
        ar: "إطفاء كشاف الإعلان المبهر: أذكى درع للمستهلك هو السؤال النقدي الهادئ.",
        en: "Switching off the commercial spotlight: a consumer's sharpest shield is a calm, curious question."
      }
    },
    {
      num: "10",
      image: "assets/episodes/ep10-stomach.svg",
      title: { ar: "المعدة", en: "The Stomach" },
      question: { ar: "رحلة لا نراها", en: "The Journey We Never See" },
      atmosphere: {
        ar: "تصور فني زجاجي مضيء يستكشف عالم الهضم والميكروبيوم بجمالية وثائقية مدهشة.",
        en: "Luminous glass-like artistic anatomical visualization revealing digestion and the microbiome."
      },
      opening: {
        ar: "لقمة طعام يومية تتحول عبر انتقال بصري سلس إلى رحلة مضيئة داخل الجهاز الهضمي.",
        en: "An everyday bite of food seamlessly transitioning into an illuminated illustrative voyage through the digestive tract."
      },
      location: {
        ar: "مطبخ يومي، طاولة التفكيك، وجدار الحكايات ثلاثي الأبعاد داخل معمل التركيبة.",
        en: "Everyday kitchen, the Dissection Table, and the 3D Story Wall inside the Formula Lab."
      },
      journey: {
        ar: "كيف يتعامل الجسم مع الطعام من اللحظة الأولى؟ وما دور الميكروبيوم في الهضم والمزاج والمناعة؟",
        en: "Tracing food from the very first bite through enzymatic breakdown and exploring the microbiome's role in digestion and wellbeing."
      },
      graphics: {
        ar: "رسوم ثلاثية الأبعاد توضيحية للجهاز الهضمي والميكروبيوم (توضيحية غير تشخيصية).",
        en: "Premium illustrative 3D digestive and microbiome visualizations (educational, non-diagnostic)."
      },
      closing: {
        ar: "احترام ذكاء الجسد الصامت: وراء كل وجبة عادية منظومة حيوية بالغة الدقة.",
        en: "Respecting the body's silent choreography: behind every ordinary meal works an extraordinary biological system."
      }
    },
    {
      num: "11",
      image: "assets/episodes/ep11-fear.svg",
      title: { ar: "الخوف", en: "Fear" },
      question: { ar: "ماذا يحدث داخل أجسامنا؟", en: "What Happens Inside Our Bodies?" },
      atmosphere: {
        ar: "تباين درامي بين الظل والضوء ونبض الأدرينالين واستجابة الجهاز العصبي في لحظات التوتر.",
        en: "Dramatic chiaroscuro lighting, heartbeat signal lines, and the nervous system's split-second survival response."
      },
      opening: {
        ar: "نبضة قلب مسموعة وإضاءة خافتة تتسع فجأة لتكشف كيف يجهز الدماغ الجسد بأكمله في أجزاء من الثانية.",
        en: "An audible heartbeat in deep shadow expanding into the split-second cascade by which the brain prepares the entire body."
      },
      location: {
        ar: "فضاءات حضرية ليلية، مساحة المواجهة مع متخصص في علم النفس والأعصاب، وجدار الحكايات.",
        en: "Atmospheric evening urban spaces, Confrontation Space with behavioral/neuroscience specialists, and the Story Wall."
      },
      journey: {
        ar: "الفرق بين الخوف الوقائي والقلق المزمن، ومسار إشارة الإنذار في الدماغ، وكيف تتفاعل الثقافة والإعلام مع مخاوفنا.",
        en: "Distinguishing protective fear from chronic anxiety, mapping the adrenaline response, and examining how culture amplifies fear."
      },
      graphics: {
        ar: "رسوم توضيحية لاستجابة الكرّ والفرّ وتغيرات النبض والتنفس داخل الجسد.",
        en: "Illustrative fight-or-flight neural and physiological response visualizations."
      },
      closing: {
        ar: "تهدئة الإضاءة والإيقاع: فهم آلية الخوف هو الخطوة الأولى لاستعادة الطمأنينة.",
        en: "Warming the light and slowing the pulse: understanding how fear works is the first step toward calm."
      }
    },
    {
      num: "12",
      image: "assets/episodes/ep12-future-human.svg",
      title: { ar: "الإنسان القادم", en: "The Future Human" },
      question: { ar: "هل سيتغير الطب كما نعرفه؟", en: "Will Medicine Change as We Know It?" },
      atmosphere: {
        ar: "تقاطع الإنسان مع التكنولوجيا الطبية الدقيقة والذكاء الاصطناعي في إضاءة مستقبلية رصينة.",
        en: "Humanity meeting precision medical imaging and AI-assisted healthcare in serene futuristic light."
      },
      opening: {
        ar: "عدسة طبية دقيقة تعكس التفاعل بين الطبيب الإنسان والأنظمة الذكية، مع سؤال عن مستقبل الرعاية الصحية.",
        en: "A precision optical lens reflecting the partnership between human clinicians and intelligent diagnostics, questioning tomorrow's medicine."
      },
      location: {
        ar: "مركز أبحاث وتقنيات طبية حديثة، طاولة التفكيك، ومساحة المواجهة في ختام الموسم.",
        en: "Modern medical technology center, the Dissection Table, and the Season Finale Confrontation Space."
      },
      journey: {
        ar: "الطب الشخصي، التصوير الطبي المتقدم، دور الذكاء الاصطناعي كأداة مساعدة للطبيب، والأسئلة الأخلاقية الكبرى حول الخصوصية والإنسانية.",
        en: "Personalized medicine, next-generation imaging, AI as a clinical aid, and the vital ethical questions surrounding privacy and human care."
      },
      graphics: {
        ar: "رسوم توضيحية للطب الشخصي والبيانات الطبية والأسئلة الأخلاقية للمستقبل.",
        en: "Illustrative visualizations of personalized medicine, precision diagnostics, and bioethical frontiers."
      },
      closing: {
        ar: "ختام الموسم الأول في قلب معمل التركيبة: مهما تطورت التكنولوجيا، يبقى الإنسان وحكايته هما أصل كل تركيبة.",
        en: "Closing Season One at the heart of the Formula Lab: however far technology advances, the human story remains the core formula."
      }
    }
  ],

  ui: {
    ar: {
      pageTitle: "التركيبة | THE FORMULA — مقترح برنامج تلفزيوني من برو ميديا إلى التلفزيون العربي",
      skipToContent: "تجاوز إلى المحتوى الرئيسي",
      navTitle: "التركيبة | THE FORMULA",
      navSubtitle: "مقترح رسمي مقدم إلى التلفزيون العربي",
      prevBtn: "السابق",
      nextBtn: "التالي",
      fullscreenLabel: "ملء الشاشة",
      menuLabel: "فهرس الأقسام",
      closeLabel: "إغلاق",
      langSwitch: "EN",
      langSwitchAria: "التبديل إلى اللغة الإنجليزية",
      zoomHint: "تكبير الصورة",

      // Section 00
      s00RouteFrom: "برو ميديا للإنتاج والتسويق",
      s00RouteTo: "التلفزيون العربي",
      s00Eyebrow: "مقترح برنامج تلفزيوني أصلي • الموسم الأول",
      s00Title: "التركيبة",
      s00DualTitle: "THE FORMULA",
      s00Tagline: "كل حاجة وراها حكاية… وكل حكاية ليها تركيبة.",
      s00StartBtn: "ابدأ العرض التقديمي",
      s00ExploreLabBtn: "استكشف معمل التركيبة",
      s00Disclaimer: "مقترح تلفزيوني أصلي مقدم من برو ميديا للنظر والدراسة من قِبل إدارة التلفزيون العربي.",

      // Section 01
      s01Kicker: "تقديم المشروع",
      s01Title: "عالم سينمائي للاكتشاف يبدأ من تفاصيل حياتنا اليومية",
      s01Lead: "«التركيبة» برنامج تلفزيوني معرفي ترفيهي أصلي ينطلق من الأشياء العادية التي نلمسها ونستخدمها كل يوم — فنجان القهوة، زجاجة العطر، حبة السكر، عبوة الفيتامينات — ليكشف ما وراءها من علم وتاريخ وثقافة وتجارة وسلوك إنساني.",
      s01Pillars: [
        { num: "٠١", title: "الفضول اليومي", body: "البدء بسؤال قريب من كل بيت عربي، بعيداً عن التنظير الجاف والمحاضرات التقليدية." },
        { num: "٠٢", title: "التحقيق المعرفي", body: "تفكيك الظواهر والمنتجات بأسلوب بصري مشوّق يجمع بين المختبر والشارع والأرشيف." },
        { num: "٠٣", title: "الحكاية الإنسانية", body: "الربط الدائم بين الحقيقة العلمية والسياق الثقافي والتجاري الذي يشكل اختياراتنا." },
        { num: "٠٤", title: "الترفيه الذكي", body: "تقديم المعلومة الموثقة بخفة ظل وحضور تلفزيوني دافئ يليق بشاشة التلفزيون العربي." }
      ],
      s01CardTitle: "لماذا هذا العرض التفاعلي؟",
      s01CardBody: "صُمم هذا الموقع ليكون العرض التقديمي نفسه؛ ليتيح لإدارة التلفزيون العربي أن ترى عالم «التركيبة» وتتخيل أستوديوه وإيقاع حلقاته قبل بدء الإنتاج، لا أن تقرأ عنه في ملف نصي تقليدي فحسب.",

      // Section 02
      s02Kicker: "الفكرة الكبرى",
      s02Title: "خلف كل منتج عادي خمس طبقات لا نراها",
      s02Lead: "يقوم البرنامج على معادلة تحريرية واضحة تميّز بوضوح بين الحقيقة العلمية والتجربة الشخصية والادعاء التجاري والسياق التاريخي والترفيه الذكي.",
      s02Nodes: [
        { sym: "٠١", title: "العلم", desc: "كيف تعمل التركيبة فعلياً داخل الجسد أو المادة؟" },
        { sym: "٠٢", title: "التاريخ", desc: "كيف بدأت القصة وتطورت عبر الثقافات والعصور؟" },
        { sym: "٠٣", title: "الثقافة", desc: "لماذا أصبحت جزءاً من طقوسنا وعاداتنا اليومية؟" },
        { sym: "٠٤", title: "التجارة", desc: "كيف تُصنع وتُسعّر وتُسوّق لنا في الإعلانات؟" },
        { sym: "=", title: "التركيبة", desc: "صورة كاملة وواعية تمنح المشاهد متعة الفهم." }
      ],

      // Section 03
      s03Kicker: "مقدّم البرنامج",
      s03Title: "د. أحمد الشافعي",
      s03Lead: "الشخصية التي تقود رحلة الاكتشاف: حضور دافئ، لغة قريبة من الجمهور، وقدرة مثبتة على تبسيط المعرفة اليومية دون تفريط في الدقة أو جاذبية السرد.",
      s03PortraitRole: "مقدّم برنامج «التركيبة» — صور مرجعية حقيقية من حضوره العام",
      s03Thumb1: "حضور أستوديو مع ميكروفون البث — أسلوب تقديم مباشر ومتفاعل",
      s03Thumb2: "إطلالة تحريرية دافئة — قابلية عالية للانتقال إلى الهوية التلفزيونية",
      s03Metrics: [
        { val: "≈ ٣ مليون", lbl: "متابع على فيسبوك (وفق بيانات المقترح المرجعية)" },
        { val: "٢٧٢.٥ ألف", lbl: "متابع على تيك توك (لقطة الحساب العام)" },
        { val: "تلفزيوني أصيل", lbl: "تطوير الهوية نحو سرد وثائقي أوسع من المقاطع القصيرة" }
      ],
      s03Note: "ملاحظة تحريرية موثقة: الأرقام المذكورة مستندة إلى بيانات المقترح ولقطات الحسابات العامة المتاحة للجمهور (فيسبوك وتيك توك) دون أي تضخيم أو اختلاق لإحصاءات غير متاحة، مع التزام كامل بالحفاظ على الهوية الحقيقية للمقدم.",
      s03Cards: [
        { title: "الشخصية البصرية على الشاشة", body: "مزيج متوازن بين الثقة العلمية وخفة الظل القريبة من المشاهد، مع تعبيرات وجه وحركة يدين طبيعية تخدم الشرح البصري." },
        { title: "التوجيه السردي للتلفزيون", body: "الانتقال من إيقاع الفيديوهات القصيرة السريعة إلى سرد تلفزيوني متماسك يمنح القصة مساحة للتحقيق والحوار والاكتشاف الميداني." },
        { title: "الأزياء والهوية المظهرية", body: "إطلالات عصرية متزنة (بليزر كحلي أو زيتي أو كاجوال أنيق بدرجات دافئة) بعيداً عن القوالب النمطية للمعطف الطبي التقليدي." },
        { title: "الاندماج داخل معمل التركيبة", body: "يتحرك المقدم بانسيابية بين مكتب القضايا وطاولة التفكيك وجدار الحكايات ومساحة المواجهة كقائد لرحلة التحقيق." }
      ],

      // Section 04
      s04Kicker: "معمل التركيبة — الأولوية البصرية الرئيسية",
      s04Title: "أستوديو تلفزيوني أصلي يجمع التحقيق بالعلم والحكاية",
      s04Lead: "«معمل التركيبة» ليس صيدلية تقليدية ولا مختبراً مستشفائياً بارداً؛ بل بيئة تلفزيونية معمارية متكاملة من خمس مناطق مترابطة تحافظ على هوية بصرية ثابتة بينما يتجدد عالمها البصري مع كل حلقة.",
      s04HeroLabel: "التصور المعماري الشامل — معمل التركيبة",
      s04HeroSub: "ألواح كحلي صوتية • خشب جوز مدخّن • نحاس مصقول • إضاءة سينمائية دافئة وخطوط أزرق علمي",
      s04PortfolioTitle: "حزمة التصورات المعمارية الكاملة للأستوديو (١٠ مخرجات متكاملة)",

      // Section 05
      s05Kicker: "البناء الدرامي للحلقة",
      s05Title: "إيقاع سردي متصاعد يحافظ على التشويق من الثانية الأولى",
      s05Lead: "تُسرد كل حلقة كقضية معرفية شيّقة تمر بخمس محطات متكاملة توازن بين الحركة البصرية والعمق العلمي والمتعة.",
      s05Steps: [
        { num: "٠١", dur: "الافتتاحية • ٣ دقائق", title: "الشيء العادي والسؤال الصادم", body: "بداية سينمائية في مكتب القضايا مع منتج يومي مألوف يطرح سؤالاً يقلب النظرة المعتادة." },
        { num: "٠٢", dur: "التفكيك • ١٠ دقائق", title: "على طاولة التفكيك", body: "قراءة الملصقات والمكونات وإجراء مقارنات بصرية وتجارب توضيحية آمنة تحت كاميرا الماكرو." },
        { num: "٠٣", dur: "الميدان • ١٢ دقيقة", title: "الرحلة الخارجية", body: "الخروج إلى المحمصة أو الورشة أو المصنع أو السوق لتتبع أصل الحكاية على أرض الواقع." },
        { num: "٠٤", dur: "الحوار • ١٠ دقائق", title: "مساحة المواجهة وجدار الحكايات", body: "استضافة متخصص لمناقشة الدليل العلمي في مقابل الادعاءات التجارية والأفكار الشائعة." },
        { num: "٠٥", dur: "الخلاصة • ٥ دقائق", title: "تركيبة الحلقة", body: "تجميع الخيوط في خلاصة واضحة وممتعة تمنح المشاهد فهماً عملياً دون وعظ أو تهويل." }
      ],

      // Section 06
      s06Kicker: "الفقرات الثابتة في البرنامج",
      s06Title: "علامات تحريرية مألوفة تخلق ارتباطاً أسبوعياً مع الجمهور",
      s06Lead: "تمنح الفقرات المتكررة للبرنامج إيقاعاً يمكن للمشاهد انتظاره والتفاعل معه تلفزيونياً ورقمياً.",
      s06Segments: [
        { tag: "فقرة استقصائية", title: "اقرأ السطر الصغير", body: "فحص سريع وممتع لملصقات المنتجات اليومية وكشف ما تخفيه المصطلحات التسويقية المعقدة." },
        { tag: "فقرة علمية آمنة", title: "تحت العدسة", body: "عرض بصري مقرب على طاولة التفكيك يوضح الظاهرة العلمية بطريقة مفهومة وآمنة تماماً." },
        { tag: "فقرة تاريخية", title: "أصل الحكاية", body: "استعادة سريعة من جدار الحكايات توضح كيف بدأ هذا المنتج أو العادة منذ قرون." },
        { tag: "فقرة حوارية", title: "سؤال للمتخصص", body: "أسئلة مباشرة من واقع الجمهور يُجاب عنها بهدوء ومرجعية علمية داخل مساحة المواجهة." },
        { tag: "فقرة ختامية", title: "التركيبة في دقيقة", body: "تلخيص بصري ذكي لأهم ما تعلّمناه في الحلقة، قابل لإعادة النشر الرقمي فوراً." }
      ],

      // Section 07
      s07Kicker: "الموسم الأول — اثنتا عشرة حلقة",
      s07Title: "خريطة الموسم الأول: ١٢ قضية يومية بهويات بصرية مستقلة",
      s07Lead: "لكل حلقة عالمها اللوني وسؤالها الرئيسي ومشهدها الافتتاحي ومواقع تصويرها ورسومها العلمية التوضيحية الخاصة. اختر أي حلقة لاستعراض ملفها البصري الكامل.",
      s07EpWord: "الحلقة",
      s07PrevEp: "الحلقة السابقة",
      s07NextEp: "الحلقة التالية",
      s07Labels: {
        opening: "المشهد الافتتاحي المقترح",
        location: "مواقع التصوير الرئيسية",
        journey: "رحلة الاكتشاف",
        graphics: "الرسوم العلمية والتاريخية",
        closing: "تصور الختام السينمائي"
      },
      s07AtlasHeading: "الدليل البصري الشامل لجميع الحلقات الاثنتي عشرة",
      s07InspectEp: "استعرض ملف الحلقة ←",
      s07Disclaimer: "تنويه علمي: جميع التصورات والرسوم العلمية والتشريحية في الحلقات هي مواد توضيحية ومعرفية فقط، ولا تُقدم كأدلة طبية سريرية أو مخرجات تشخيصية.",

      // Section 08
      s08Kicker: "الهوية البصرية والإخراج",
      s08Title: "لغة بصرية تجمع فخامة الوثائقي بذكاء المختبر العصري",
      s08Lead: "نظام بصري متماسك يبتعد تماماً عن الرسوم العلمية الطفولية والمختبرات المعقمة والمبالغة في ألوان النيون، ليقدم صورة تلفزيونية راقية ومميزة.",
      s08Palette: [
        { name: "الكحلي العميق", hex: "#101B2B", role: "الأرضية المعمارية والوقار البصري" },
        { name: "الفحمي الداكن", hex: "#171C25", role: "العمق السينمائي والتباين" },
        { name: "الأبيض الدافئ", hex: "#F6F4EF", role: "وضوح القراءة والنقاء التحريري" },
        { name: "المرجاني", hex: "#FF755F", role: "الدفء الإنساني ونقاط التشويق" },
        { name: "الأزرق العلمي", hex: "#75D6E8", role: "إشارات التحليل والاكتشاف" },
        { name: "الرمادي الفولاذي", hex: "#8C9BA9", role: "التفاصيل الهندسية الهادئة" }
      ],
      s08Pillars: [
        { title: "التصوير السينمائي", body: "عدسات سينمائية بعمق ميدان مدروس، ولقطات ماكرو عالية الدقة للأشياء اليومية، وحركة كاميرا سلسة بين مناطق الأستوديو." },
        { title: "الموشن جرافيك والرسوم", body: "خطوط هندسية رفيعة، دوائر تحليلية، ومقارنات بصرية نظيفة تدعم الفهم دون إغراق الشاشة بالنصوص." },
        { title: "الخطوط العربية والإنجليزية", body: "اعتماد خطوط عربية معاصرة عالية الوضوح مع تشكيل غير مقصوص وإيقاع طباعي مريح للعين على الشاشات التلفزيونية والرقمية." }
      ],

      // Section 09
      s09Kicker: "الجمهور المستهدف",
      s09Title: "برنامج يجمع العائلة العربية والشباب الباحث عن المعرفة الممتعة",
      s09Lead: "يخاطب «التركيبة» شريحة عربية واسعة تبحث عن محتوى ذكي وموثوق يمس حياتها اليومية بأسلوب عصري بعيد عن التعقيد.",
      s09Cards: [
        { title: "الشباب العربي (١٨–٣٥ عاماً)", body: "جمهور رقمي فضولي يتابع المحتوى المعرفي السريع، ويبحث عن نسخة تلفزيونية أعمق وأكثر مصداقية." },
        { title: "العائلة العربية", body: "قضايا يومية مشتركة حول الغذاء والنوم والنظافة والعادات اليومية تفتح نقاشاً صحياً داخل كل بيت." },
        { title: "المستهلك الواعي", body: "المشاهد المهتم بفهم ما يشتريه ويستخدمه يومياً بعيداً عن التضليل الإعلاني أو الشائعات المتداولة." }
      ],

      // Section 10
      s10Kicker: "الامتداد الرقمي",
      s10Title: "منظومة محتوى متكاملة تعيش قبل الحلقة وبعدها",
      s10Lead: "صُممت بنية «التركيبة» لتعمل بسلاسة بين الشاشة الرئيسية والمنصات الرقمية دون أن يفقد البرنامج هويته التلفزيونية الرفيعة.",
      s10Cards: [
        { title: "مقتطفات قصيرة عالية التأثير", body: "استخلاص أسئلة ومقارنات «التركيبة في دقيقة» و«اقرأ السطر الصغير» لجمهور يوتيوب وفيسبوك وتيك توك وإنستغرام." },
        { title: "ملفات بصرية تفاعلية", body: "بطاقات معرفية قابلة للمشاركة تلخص أبرز الحقائق والمقارنات العلمية لكل حلقة بعد بثها." },
        { title: "أسئلة الجمهور للموسم", body: "إشراك المشاهدين في اقتراح الأشياء اليومية التي يرغبون في تفكيك تركيبتها في الحلقات القادمة." }
      ],

      // Section 11
      s11Kicker: "المسؤولية التحريرية والضوابط العلمية",
      s11Title: "مصداقية راسخة تحمي المشاهد وتصون مكانة القناة",
      s11Lead: "يلتزم البرنامج بميثاق تحريري وعلمي صارم يفصل بوضوح بين المعلومة العلمية والتجربة الشخصية والادعاء التجاري.",
      s11Checks: [
        "مراجعة كافة المحتويات العلمية والطبية مسبقاً من قِبل متخصصين مؤهلين قبل التصوير والبث.",
        "الامتناع التام عن تقديم تشخيصات طبية فردية أو وصفات علاجية شخصية عبر الشاشة.",
        "عدم إطلاق أي ادعاءات طبية غير مدعومة بدليل علمي موثق، وتوضيح أن الرسوم التفاعلية توضيحية وليست تشخيصية.",
        "الالتزام الصارم بمعايير السلامة المهنية في جميع العروض والتجارب التوضيحية داخل الأستوديو والميدان.",
        "استقلالية تحريرية كاملة تمنع تحويل البرنامج إلى إعلان تجاري مقنّع لأي منتج أو علامة تجارية.",
        "توثيق دقيق للخبراء والجهات المشاركة دون اختلاق أي شراكات أو مقابلات غير مؤكدة."
      ],

      // Section 12
      s12Kicker: "التصور الإنتاجي",
      s12Title: "خطة إنتاج مرنة وقابلة للتنفيذ بمعايير البث الرفيع",
      s12Lead: "يجمع نموذج الإنتاج بين كفاءة التصوير داخل أستوديو معمل التركيبة الموحد ومرونة الوحدات الميدانية الصغيرة في الرحلات الخارجية.",
      s12Cards: [
        { title: "الأستوديو الثابت المتجدد", body: "تصوير مجمّع لحلقات الموسم داخل معمل التركيبة بتغيير العناصر البصرية على جدار الحكايات وطاولة التفكيك، مما يرفع القيمة الإنتاجية ويضبط الكلفة." },
        { title: "وحدات تصوير ميدانية رشيقة", body: "فريق وثائقي سينمائي مرن لتصوير المحامص والورش والمختبرات والأسواق بجودة صورة موحدة." },
        { title: "ورشة بحث ومراجعة علمية", body: "فريق إعداد متخصص يعمل بالتوازي مع مستشارين علميين لضمان دقة كل ملف قضية قبل دخول الأستوديو." },
        { title: "حزمة ما بعد الإنتاج والجرافيك", body: "نظام قوالب بصرية وموشن جرافيك جاهز يضمن هوية موحدة وسرعة تسليم احترافية لجميع الحلقات الـ ١٢." }
      ],

      // Section 13
      s13Kicker: "لماذا التركيبة؟",
      s13Title: "قيمة إبداعية وجماهيرية نادرة في المشهد التلفزيوني العربي",
      s13Lead: "يملأ البرنامج فجوة حقيقية بين البرامج العلمية الأكاديمية الجافة وبين المحتوى الترفيهي السطحي.",
      s13Cards: [
        { title: "فورمات أصلي قابل للاستمرار", body: "عالم الأشياء اليومية لا ينفد؛ مما يمنح البرنامج قابلية طبيعية للتجدد عبر مواسم متعددة." },
        { title: "هوية بصرية لا تُنسى", body: "معمل التركيبة وطاولة التفكيك وجدار الحكايات تخلق بصمة بصرية فورية تميّز البرنامج منذ اللقطة الأولى." },
        { title: "جسر بين التلفزيون والرقمي", body: "مقدم يمتلك حضوراً رقمياً واسعاً مع معالجة تلفزيونية سينمائية ترتقي بالتجربة إلى مستوى الشاشة الكبرى." }
      ],

      // Section 14
      s14Kicker: "لماذا التلفزيون العربي؟",
      s14Title: "توافق طبيعي مع هوية شاشة تجمع العمق المعرفي بالجودة البصرية",
      s14Lead: "ينسجم «التركيبة» مع طموح التلفزيون العربي في تقديم برامج ثقافية ومعرفية معاصرة تخاطب العقل العربي بلغة بصرية راقية.",
      s14Cards: [
        { title: "توافق الخط التحريري", body: "احترام عقل المشاهد، الرصانة المعرفية، والانفتاح على الثقافة اليومية العربية والعالمية." },
        { title: "إضافة نوعية لخارطة البرامج", body: "برنامج معرفي ترفيهي عائلي يعزز التنوع البرامجي ويجذب جمهوراً شاباً وعائلياً في آن واحد." },
        { title: "قوة الانتشار المشترك", body: "تكامل بين هيبة البث التلفزيوني للتلفزيون العربي والانتشار الرقمي العريض لجمهور المقدم ومحتوى البرنامج." }
      ],

      // Section 15 (ProMedia Closing Statement — Directly Visible)
      s15Kicker: "كلمة برو ميديا الختامية",
      s15Title: "التزامنا نحو شراكة إبداعية تليق بالشاشة والمشاهد",
      s15Badge: "مقترح رسمي للنظر والدراسة",
      s15Paragraphs: [
        "انطلاقاً من إيماننا في برو ميديا بأن البرامج التلفزيونية الاستثنائية تبدأ من فكرة صادقة وعالم بصري متكامل، نضع بين أيدي إدارة التلفزيون العربي مقترح برنامج «التركيبة | THE FORMULA» بوصفه مشروعاً تلفزيونياً أصلياً مصمماً خصيصاً ليجمع بين متعة الاكتشاف ورصانة المعرفة.",
        "لقد حرصنا في هذا العرض التفاعلي على أن نُريكم البرنامج كما نتخيله على الشاشة: من تصميم «معمل التركيبة» بمناطقه الخمس، إلى الهوية البصرية للموسم الأول بحلقاته الاثنتي عشرة، مروراً بضوابط المسؤولية التحريرية والعلمية التي نعتبرها الأساس الأول لنجاح أي عمل معرفي.",
        "يسعدنا في برو ميديا مناقشة تفاصيل التطوير التحريري والإنتاجي والحلقة التجريبية مع فريقكم الكريم، وتكييف التصور بما يخدم الرؤية البرامجية للتلفزيون العربي على أكمل وجه."
      ],
      s15SigTitle: "برو ميديا للإنتاج الإعلامي والتسويق",
      s15SigSub: "مقترح أصلي مقدم للنظر من قِبل إدارة التلفزيون العربي",

      // Section 16
      s16Title: "التركيبة",
      s16Sub: "THE FORMULA",
      s16Tagline: "كل حاجة وراها حكاية… وكل حكاية ليها تركيبة.",
      s16Note: "عرض تقديمي تفاعلي أصلي من إعداد برو ميديا — مقدم للدراسة والنظر من قِبل التلفزيون العربي. هذا المقترح لا يمثل إعلاناً عن تعاقد أو اعتماد نهائي.",
      s16BackTop: "العودة إلى البداية",
      s16Footer: "برو ميديا للإنتاج الإعلامي والتسويق • مقترح برنامج «التركيبة | THE FORMULA»"
    },

    en: {
      pageTitle: "THE FORMULA | التركيبة — Official Interactive Television Proposal (ProMedia → Al Araby Television)",
      skipToContent: "Skip to main content",
      navTitle: "THE FORMULA | التركيبة",
      navSubtitle: "Official Proposal to Al Araby Television",
      prevBtn: "Prev",
      nextBtn: "Next",
      fullscreenLabel: "Fullscreen",
      menuLabel: "Section Index",
      closeLabel: "Close",
      langSwitch: "عربي",
      langSwitchAria: "Switch to Arabic",
      zoomHint: "Expand Visual",

      // Section 00
      s00RouteFrom: "ProMedia Production & Marketing",
      s00RouteTo: "Al Araby Television",
      s00Eyebrow: "Original Television Format Proposal • Season One",
      s00Title: "THE FORMULA",
      s00DualTitle: "التركيبة",
      s00Tagline: "Behind every everyday object is a story… and behind every story is a formula.",
      s00StartBtn: "Start Presentation",
      s00ExploreLabBtn: "Explore The Formula Lab",
      s00Disclaimer: "An original television program proposal submitted by ProMedia for consideration by Al Araby Television.",

      // Section 01
      s01Kicker: "Project Introduction",
      s01Title: "A Cinematic World of Discovery Starting from Everyday Life",
      s01Lead: "THE FORMULA is an original infotainment and discovery television series that begins with ordinary everyday objects—a morning cup of coffee, a bottle of perfume, a spoon of sugar, a jar of vitamins—and uncovers the extraordinary stories of science, history, culture, commerce, and human behavior behind them.",
      s01Pillars: [
        { num: "01", title: "Everyday Curiosity", body: "Starting with relatable questions from every Arab household—never dry academic lectures." },
        { num: "02", title: "Visual Investigation", body: "Deconstructing products and habits across the Lab, field locations, and historical archives." },
        { num: "03", title: "Human Storytelling", body: "Connecting scientific truth with the cultural rituals and commercial forces shaping our choices." },
        { num: "04", title: "Intellectual Entertainment", body: "Delivering verified insight with warmth, humor, and cinema-grade television craft." }
      ],
      s01CardTitle: "The Website Is the Pitch",
      s01CardBody: "Rather than a static text deck, this interactive presentation lets Al Araby Television experience the atmosphere, architectural studio, and twelve-episode vision of THE FORMULA before production begins.",

      // Section 02
      s02Kicker: "The Big Idea",
      s02Title: "Five Hidden Layers Behind Every Ordinary Object",
      s02Lead: "The format is anchored by a clear editorial framework that carefully distinguishes between scientific facts, personal experiences, commercial claims, historical context, and smart entertainment.",
      s02Nodes: [
        { sym: "01", title: "Science", desc: "How does the formula actually work inside our bodies or materials?" },
        { sym: "02", title: "History", desc: "Where did the object begin, and how did it travel across eras?" },
        { sym: "03", title: "Culture", desc: "Why did it become woven into our daily human rituals?" },
        { sym: "04", title: "Commerce", desc: "How is it manufactured, priced, and sold through modern advertising?" },
        { sym: "=", title: "The Formula", desc: "A complete, illuminating perspective that empowers the viewer." }
      ],

      // Section 03
      s03Kicker: "The Presenter",
      s03Title: "Dr. Ahmed El Shafei",
      s03Lead: "The warm, curious personality guiding every investigation—combining accessible scientific communication, expressive on-camera charisma, and a deep rapport with millions of Arab viewers.",
      s03PortraitRole: "Host of THE FORMULA — Authentic Public Reference Imagery",
      s03Thumb1: "Broadcast studio presence with microphone — expressive, direct-to-camera delivery",
      s03Thumb2: "Warm editorial styling — natural evolution toward prestige television",
      s03Metrics: [
        { val: "≈ 3M", lbl: "Facebook followers (per supplied proposal snapshot)" },
        { val: "272.5K", lbl: "TikTok followers (public profile snapshot)" },
        { val: "TV Evolution", lbl: "Elevated beyond short-form clips into cinematic storytelling" }
      ],
      s03Note: "Editorial transparency note: Audience figures reflect the supplied proposal reference and publicly visible profile snapshots (Facebook & TikTok) without fabricated metrics or unverified claims. Authentic facial identity is preserved throughout.",
      s03Cards: [
        { title: "Visual Personality Profile", body: "Approachable scientific clarity paired with natural humor, expressive gestures, and genuine curiosity." },
        { title: "On-Camera Television Direction", body: "Evolving from rapid social media takes into measured, immersive documentary pacing with field exploration and expert dialogue." },
        { title: "Wardrobe & Visual Styling", body: "Refined smart-editorial wardrobe (navy and olive tailored layers, warm textures) moving beyond clinical white-coat clichés." },
        { title: "Studio Integration", body: "Moving fluidly across the Case Desk, Dissection Table, Story Wall, and Confrontation Space as the audience's investigative guide." }
      ],

      // Section 04
      s04Kicker: "The Formula Lab — Main Visual Priority",
      s04Title: "An Original Broadcast Environment Uniting Science, Investigation & Story",
      s04Lead: "THE FORMULA LAB is neither a conventional pharmacy nor a sterile hospital lab. It is a distinctive architectural television world of five interconnected zones—instantly recognizable across episodes while adapting its visual atmosphere to every topic.",
      s04HeroLabel: "Complete Architectural Concept — The Formula Lab",
      s04HeroSub: "Acoustic Deep Navy • Smoked Walnut Slats • Brushed Brass • Warm Tungsten & Scientific Cyan Lighting",
      s04PortfolioTitle: "Complete Studio Architectural Portfolio (10 Cohesive Deliverables)",

      // Section 05
      s05Kicker: "Episode Story Structure",
      s05Title: "A Five-Act Investigative Arc Built for Primetime Retention",
      s05Lead: "Each episode unfolds as a captivating discovery case moving smoothly between studio investigation, field journeys, and expert dialogue.",
      s05Steps: [
        { num: "01", dur: "Cold Open • 3 Min", title: "The Everyday Hook", body: "A cinematic opening at the Case Desk turning an ordinary object into an irresistible central question." },
        { num: "02", dur: "Investigation • 10 Min", title: "At the Dissection Table", body: "Reading labels, comparing ingredients, and conducting safe visual demonstrations under overhead macro lenses." },
        { num: "03", dur: "Field • 12 Min", title: "The Outside Journey", body: "Stepping into roasteries, workshops, factories, or retail aisles to trace the story at its real-world source." },
        { num: "04", dur: "Dialogue • 10 Min", title: "Confrontation & Story Wall", body: "Engaging a specialist to weigh scientific evidence against commercial claims and historical context." },
        { num: "05", dur: "Synthesis • 5 Min", title: "The Episode Formula", body: "Bringing every thread together in a clear, memorable takeaway—insightful without preaching." }
      ],

      // Section 06
      s06Kicker: "Recurring Program Segments",
      s06Title: "Signature Format Beats That Build Weekly Viewer Rituals",
      s06Lead: "Recurring segments create rhythmic familiarity on air while offering natural shareable moments across digital platforms.",
      s06Segments: [
        { tag: "Consumer Literacy", title: "Read the Fine Print", body: "A sharp, entertaining breakdown of everyday product labels translating complex jargon into plain truth." },
        { tag: "Safe Science", title: "Under the Lens", body: "Close-up visual demonstrations at the Dissection Table making hidden physical and chemical principles tangible." },
        { tag: "Cultural Archive", title: "Origin of the Story", body: "Fast-paced historical storytelling on the Story Wall tracing how everyday habits evolved over centuries." },
        { tag: "Expert Dialogue", title: "Question for the Specialist", body: "Direct real-world questions addressed calmly with qualified specialists in the Confrontation Space." },
        { tag: "Signature Finale", title: "The Formula in 60 Seconds", body: "A crisp visual synthesis of the episode's core insights, engineered for instant digital recall." }
      ],

      // Section 07
      s07Kicker: "First Season — Twelve Episodes",
      s07Title: "Season One Slate: 12 Everyday Mysteries, 12 Visual Worlds",
      s07Lead: "Every episode receives an individual visual atmosphere, central question, opening scene, filming environment, and illustrative graphic language. Select any episode to inspect its complete dossier.",
      s07EpWord: "Episode",
      s07PrevEp: "Previous Episode",
      s07NextEp: "Next Episode",
      s07Labels: {
        opening: "Suggested Opening Scene",
        location: "Main Filming Locations",
        journey: "Discovery Journey",
        graphics: "Scientific & Historical Graphics",
        closing: "Cinematic Closing Concept"
      },
      s07AtlasHeading: "Complete Visual Atlas — All Twelve Season One Episodes",
      s07InspectEp: "Inspect Episode Dossier →",
      s07Disclaimer: "Scientific notice: All scientific and anatomical visualizations across the episodes are strictly illustrative educational concepts, not clinical evidence or diagnostic output.",

      // Section 08
      s08Kicker: "Visual Identity & Direction",
      s08Title: "Prestige Documentary Craft Meets Contemporary Scientific Elegance",
      s08Lead: "A disciplined design language that avoids childish science clichés, sterile lab imagery, and neon overload in favor of warm architectural cinema.",
      s08Palette: [
        { name: "Deep Navy", hex: "#101B2B", role: "Architectural depth & editorial authority" },
        { name: "Charcoal", hex: "#171C25", role: "Cinematic contrast & shadow" },
        { name: "Warm White", hex: "#F6F4EF", role: "Editorial clarity & legibility" },
        { name: "Coral", hex: "#FF755F", role: "Human warmth & narrative spark" },
        { name: "Scientific Cyan", hex: "#75D6E8", role: "Curiosity, analysis & precision" },
        { name: "Muted Steel", hex: "#8C9BA9", role: "Subtle structural detail" }
      ],
      s08Pillars: [
        { title: "Cinematography", body: "Cinema prime lenses, tactile macro photography of everyday objects, and fluid multi-zone dolly choreography." },
        { title: "Motion Graphics", body: "Fine architectural hairlines, clean analytical overlays, and intuitive visual comparisons that illuminate without clutter." },
        { title: "Bilingual Typography", body: "Balanced Arabic and English typographic systems engineered for effortless broadcast and digital readability." }
      ],

      // Section 09
      s09Kicker: "Target Audience",
      s09Title: "Designed for Curious Arab Youth and Modern Households",
      s09Lead: "THE FORMULA bridges generations with intelligent, trustworthy storytelling rooted in shared everyday experiences.",
      s09Cards: [
        { title: "Curious Arab Youth (18–35)", body: "Digitally native viewers who love fast knowledge content and crave a deeper, cinema-grade television experience." },
        { title: "The Arab Family", body: "Everyday themes around coffee, nutrition, sleep, and home habits that spark healthy conversation across the living room." },
        { title: "Conscious Consumers", body: "Viewers seeking clarity on the products they buy and use every day—free from marketing hype or fear-mongering." }
      ],

      // Section 10
      s10Kicker: "Digital Extension",
      s10Title: "A Multi-Platform Ecosystem Extending Every Episode's Reach",
      s10Lead: "Engineered from day one for seamless synergy between linear television broadcast and high-engagement social platforms.",
      s10Cards: [
        { title: "High-Impact Vertical Cutdowns", body: "Native clips from 'The Formula in 60 Seconds' and 'Read the Fine Print' tailored for YouTube, Facebook, TikTok, and Instagram." },
        { title: "Shareable Visual Cards", body: "Clean post-broadcast infographics summarizing key comparisons and verified takeaways from each episode." },
        { title: "Audience-Driven Case Files", body: "Inviting viewers across the Arab world to nominate everyday objects for future season investigations." }
      ],

      // Section 11
      s11Kicker: "Editorial Responsibility",
      s11Title: "Rigorous Standards That Protect Viewers and Network Credibility",
      s11Lead: "Every episode upholds strict editorial boundaries separating scientific fact, personal experience, commercial claims, and entertainment.",
      s11Checks: [
        "All scientific and medical content is reviewed in advance by qualified specialists prior to production and broadcast.",
        "Zero individual medical diagnoses, personal prescriptions, or clinical directives offered on air.",
        "No unsupported medical claims; all anatomical and scientific visuals are clearly framed as educational illustrations.",
        "Strict adherence to laboratory and on-location safety protocols for every visual demonstration.",
        "Complete editorial independence—never turning the program into disguised product advertising or paid endorsements.",
        "Accurate attribution of experts and sources with zero fabricated partnerships or unverified statistics."
      ],

      // Section 12
      s12Kicker: "Production Concept",
      s12Title: "Scalable, Broadcast-Ready Production Architecture",
      s12Lead: "Balancing high visual ambition with smart production efficiency through a modular studio hub and agile field units.",
      s12Cards: [
        { title: "Modular Studio Hub", body: "Block-shooting studio segments inside The Formula Lab while transforming Story Wall visuals and Dissection Table artifacts per episode." },
        { title: "Agile Documentary Field Units", body: "Compact cinema crews capturing roasteries, ateliers, laboratories, and retail spaces with unified color science." },
        { title: "Research & Specialist Desk", body: "Dedicated editorial researchers collaborating with vetted scientific advisors before every script lock." },
        { title: "Unified Post & Graphics Pipeline", body: "Custom broadcast graphics package ensuring consistent visual polish and reliable delivery across all 12 episodes." }
      ],

      // Section 13
      s13Kicker: "Why THE FORMULA?",
      s13Title: "A Rare Creative Proposition in Contemporary Arab Television",
      s13Lead: "Bridging the gap between intimidating academic documentaries and disposable lightweight entertainment.",
      s13Cards: [
        { title: "Endlessly Renewable Format", body: "Everyday life offers an inexhaustible slate of relatable topics—built naturally for multi-season longevity." },
        { title: "Unmistakable Visual Signature", body: "The Formula Lab, Dissection Table, and Story Wall establish instant brand recognition from the very first frame." },
        { title: "Proven Presenter Meets Prestige TV", body: "Uniting an established digital communicator with high-craft broadcast storytelling built for the big screen." }
      ],

      // Section 14
      s14Kicker: "Why Al Araby Television?",
      s14Title: "A Natural Fit for a Network Defined by Depth and Visual Craft",
      s14Lead: "THE FORMULA aligns seamlessly with Al Araby Television's reputation for intelligent, visually distinguished programming.",
      s14Cards: [
        { title: "Editorial Alignment", body: "Respecting viewer intelligence with balanced, culturally resonant, and visually ambitious factual storytelling." },
        { title: "Distinctive Slate Addition", body: "A flagship infotainment-discovery series attracting both younger digital audiences and family primetime viewers." },
        { title: "Cross-Platform Amplification", body: "Combining Al Araby Television's broadcast prestige with organic digital momentum around every episode." }
      ],

      // Section 15 (ProMedia Closing Statement — Directly Visible)
      s15Kicker: "ProMedia Closing Statement",
      s15Title: "Our Commitment to a Partnership Worthy of the Screen",
      s15Badge: "Submitted for Formal Consideration",
      s15Paragraphs: [
        "At ProMedia, we believe landmark television begins with an honest question and a vivid visual world. We present THE FORMULA | التركيبة to Al Araby Television as an original television format crafted to unite the joy of discovery with the discipline of verified knowledge.",
        "This interactive presentation was created so your team can see and feel the show before a single camera rolls—from the five interconnected zones of The Formula Lab to the twelve individually visualized Season One episodes and the editorial safeguards guiding every frame.",
        "We welcome the opportunity to collaborate with Al Araby Television's programming leadership on editorial refinement, pilot development, and production planning tailored to your network's vision."
      ],
      s15SigTitle: "ProMedia — Media Production & Marketing",
      s15SigSub: "Original Television Format Proposal Submitted for Consideration by Al Araby Television",

      // Section 16
      s16Title: "THE FORMULA",
      s16Sub: "التركيبة",
      s16Tagline: "Behind every everyday object is a story… and behind every story is a formula.",
      s16Note: "An original interactive television proposal by ProMedia submitted for consideration by Al Araby Television. This presentation does not imply network approval or commission.",
      s16BackTop: "Back to Opening",
      s16Footer: "ProMedia Media Production & Marketing • THE FORMULA | التركيبة"
    }
  }
};
