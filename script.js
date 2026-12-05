const toggle = document.querySelector(".menu-toggle");
const nav = document.querySelector(".nav");
if (toggle && nav) {
  toggle.addEventListener("click", () => {
    const open = nav.classList.toggle("open");
    toggle.setAttribute("aria-expanded", String(open));
    toggle.textContent = open ? "×" : "☰";
  });
  nav.querySelectorAll("a").forEach(link => link.addEventListener("click", () => {
    nav.classList.remove("open");
    toggle.setAttribute("aria-expanded", "false");
    toggle.textContent = "☰";
  }));
}
const year = document.getElementById("year");
if (year) year.textContent = new Date().getFullYear();

// Website enquiries are stored directly in the private EcoPack CRM database.
const requestForm = document.getElementById("request-form");
if (requestForm) {
  requestForm.addEventListener("submit", async (event) => {
    event.preventDefault();
    if (!requestForm.reportValidity()) return;
    const submitButton = requestForm.querySelector('button[type="submit"]');
    const note = requestForm.querySelector(".form-note");
    submitButton.disabled = true;
    submitButton.textContent = "Sending request…";
    const value = (name) => {
      const field = requestForm.querySelector('[name="' + name + '"]');
      return field ? field.value.trim() : "";
    };
    const payload = {
      name: value("Name"),
      email: value("Email"),
      business_name: value("Business / brand") || null,
      product: value("Product"),
      packaging_type: value("Packaging type") || null,
      approximate_size: value("Approximate size") || null,
      estimated_quantity: value("Estimated quantity") || null,
      budget_range: value("Budget range") || null,
      details: value("Additional details") || null,
      source: "website",
      status: "new"
    };
    try {
      const response = await fetch("https://lyiewqmjswipjufddogi.supabase.co/rest/v1/leads", {
        method: "POST",
        headers: {
          "apikey": "sb_publishable_euEeAiFWSuNQl0-cC8ItNw_VKqeAiVT",
          "Authorization": "Bearer sb_publishable_euEeAiFWSuNQl0-cC8ItNw_VKqeAiVT",
          "Content-Type": "application/json",
          "Prefer": "return=minimal"
        },
        body: JSON.stringify(payload)
      });
      if (!response.ok) throw new Error("Request could not be saved. Please email soekhubzone@gmail.com directly.");
      requestForm.reset();
      if (note) note.textContent = "Thank you. Your enquiry has been submitted to EcoPack Studio.";
      submitButton.textContent = "Request submitted ✓";
    } catch (error) {
      if (note) note.textContent = error.message;
      submitButton.disabled = false;
      submitButton.textContent = "Try again";
    }
  });
}

// English / Myanmar language support for the public website.
(() => {
  const my = {
    "Solutions": "ဖြေရှင်းနည်းများ", "Concepts": "ဒီဇိုင်းအယူအဆများ", "Our approach": "ကျွန်ုပ်တို့၏ ချဉ်းကပ်ပုံ", "Choose packaging": "ထုပ်ပိုးမှု ရွေးချယ်ရန်", "FAQ": "မေးလေ့ရှိသော မေးခွန်းများ", "About": "အကြောင်း", "Start a conversation": "ဆွေးနွေးရန် စတင်ပါ",
    "BETTER PACKAGING STARTS WITH BETTER CHOICES": "ပိုမိုကောင်းမွန်သော ထုပ်ပိုးမှုသည် ပိုမိုကောင်းမွန်သော ရွေးချယ်မှုများမှ စတင်သည်", "Good ideas.": "စိတ်ကူးကောင်းများ။", "Lighter": "ပေါ့ပါးပြီး", " packaging.": "အကျိုးသက်ရောက်မှုနည်းသော ထုပ်ပိုးမှု။", "Thoughtful packaging concepts for brands that want to protect what matters — while using materials more intentionally.": "အရေးကြီးသောအရာများကို ကာကွယ်ရင်း ပစ္စည်းများကို ရည်ရွယ်ချက်ရှိရှိ အသုံးပြုလိုသော အမှတ်တံဆိပ်များအတွက် စဉ်းစားဖန်တီးထားသည့် ထုပ်ပိုးမှု အယူအဆများ။", "Explore solutions": "ဖြေရှင်းနည်းများကို ကြည့်ရန်", "How we think": "ကျွန်ုပ်တို့၏ အတွေးအမြင်", "Less excess. More purpose.": "အပိုအလျှံနည်းပါး၊ ရည်ရွယ်ချက်ပိုမိုပြည့်ဝ။", "A more considered way to pack.": "ပိုမိုစဉ်းစားချင့်ချိန်သော ထုပ်ပိုးမှုပုံစံ။", "MADE TO": "ရည်ရွယ်ချက်ဖြင့်", "MATTER": "ဖန်တီးထားသည်", "a little": "အမှိုက်", "less waste.": "နည်းနည်းလျှော့ချပါ။", "THOUGHTFUL BY DESIGN": "စဉ်းစားဖန်တီးထားသော ဒီဇိုင်း", "MATERIALS WITH A PURPOSE": "ရည်ရွယ်ချက်ရှိသော ပစ္စည်းများ", "DESIGN WITH PURPOSE": "ရည်ရွယ်ချက်ရှိရှိ ဒီဇိုင်းဆွဲပါ", "USE MATERIALS WISELY": "ပစ္စည်းများကို ပညာရှိစွာ အသုံးပြုပါ", "KEEP IT PRACTICAL": "လက်တွေ့ကျအောင် ထားပါ", "THINK CIRCULAR": "ပြန်လည်အသုံးချမှုကို စဉ်းစားပါ",
    "WHAT WE EXPLORE": "ကျွန်ုပ်တို့ စူးစမ်းလေ့လာသည့်အရာများ", "Packaging that": "ထုပ်ပိုးမှုက", "makes sense.": "အဓိပ္ပာယ်ရှိစေသည်။", "There is no one-size-fits-all material. The right choice depends on your product, customer, supply chain and end-of-life options.": "အရာအားလုံးနှင့် ကိုက်ညီသည့် ပစ္စည်းတစ်မျိုးတည်း မရှိပါ။ သင့်ထုတ်ကုန်၊ ဖောက်သည်၊ ထောက်ပံ့ရေးကွင်းဆက်နှင့် အသုံးပြုပြီးနောက် စီမံခန့်ခွဲနိုင်မှုတို့အပေါ် မူတည်၍ သင့်တော်သော ရွေးချယ်မှုကို ဆုံးဖြတ်ပါ။", "Paper & fibre": "စက္ကူနှင့် ဖိုင်ဘာ", "Paper-based concepts, moulded fibre and right-sized cartons for everyday packaging needs.": "နေ့စဉ်ထုပ်ပိုးမှု လိုအပ်ချက်များအတွက် စက္ကူအခြေခံ အယူအဆများ၊ ပုံသွင်းဖိုင်ဘာနှင့် သင့်တော်သော အရွယ်အစားရှိ သေတ္တာများ။", "Reusable formats": "ပြန်လည်အသုံးပြုနိုင်သော ပုံစံများ", "Durable packaging ideas designed around reuse, refill and return where practical.": "လက်တွေ့ဖြစ်နိုင်သည့် နေရာများတွင် ပြန်သုံးခြင်း၊ ပြန်ဖြည့်ခြင်းနှင့် ပြန်အပ်ခြင်းတို့ကို အခြေခံ၍ ဖန်တီးထားသော ခိုင်ခံ့သည့် ထုပ်ပိုးမှု အယူအဆများ။", "Compostable options": "ဆွေးမြေ့နိုင်သော ရွေးချယ်စရာများ", "Explore suitable compostable materials with clear attention to local disposal conditions.": "ဒေသတွင်း စွန့်ပစ်စနစ်ကို ထည့်သွင်းစဉ်းစားပြီး သင့်တော်သော ဆွေးမြေ့နိုင်သည့် ပစ္စည်းများကို လေ့လာပါ။", "Explore this direction": "ဤရွေးချယ်မှုကို လေ့လာရန်", "Material performance and environmental benefits depend on sourcing, product requirements, local infrastructure and actual disposal practices.": "ပစ္စည်း၏ စွမ်းဆောင်ရည်နှင့် ပတ်ဝန်းကျင်ဆိုင်ရာ အကျိုးကျေးဇူးများသည် ရင်းမြစ်၊ ထုတ်ကုန်လိုအပ်ချက်၊ ဒေသတွင်း အခြေခံအဆောက်အအုံနှင့် အမှန်တကယ် စွန့်ပစ်ပုံတို့အပေါ် မူတည်ပါသည်။",
    "THE CONCEPT COLLECTION": "ဒီဇိုင်းအယူအဆ စုစည်းမှု", "Ideas for": "နေ့စဉ်သုံး", "everyday products.": "ထုတ်ကုန်များအတွက် အကြံဉာဏ်များ။", "A starting gallery of packaging formats to explore. Each concept can be adapted to product size, protection needs, budget and local material availability.": "လေ့လာနိုင်ရန် ထုပ်ပိုးမှုပုံစံများ၏ အစပြုစုစည်းမှုဖြစ်သည်။ အယူအဆတစ်ခုချင်းစီကို ထုတ်ကုန်အရွယ်အစား၊ ကာကွယ်ရေးလိုအပ်ချက်၊ ဘတ်ဂျက်နှင့် ဒေသတွင်းပစ္စည်းရရှိနိုင်မှုအလိုက် ပြင်ဆင်နိုင်ပါသည်။", "Kraft mailer": "Kraft စာပို့အိတ်", "For lightweight apparel, accessories and non-fragile goods.": "ပေါ့ပါးသော အဝတ်အထည်၊ အသုံးအဆောင်နှင့် မကွဲရှလွယ်သော ပစ္စည်းများအတွက်။", "Right-sized carton": "သင့်တော်သော အရွယ်အစားရှိ သေတ္တာ", "A compact box concept designed to reduce unnecessary empty space.": "မလိုအပ်သော လွတ်နေရာများကို လျှော့ချရန် ဖန်တီးထားသော ကျစ်လစ်သည့် သေတ္တာအယူအဆ။", "Protective insert": "ကာကွယ်ပေးသည့် အတွင်းခံ", "Formed-fibre cushioning concept for selected fragile products.": "ရွေးချယ်ထားသော ကွဲရှလွယ်သည့် ထုတ်ကုန်များအတွက် ပုံသွင်းဖိုင်ဘာ ကူရှင်အယူအဆ။", "Reusable carry bag": "ပြန်သုံးနိုင်သော သယ်ယူအိတ်", "A durable carry format for repeat use and suitable return systems.": "အကြိမ်ကြိမ် အသုံးပြုရန်နှင့် သင့်တော်သော ပြန်အပ်စနစ်အတွက် ခိုင်ခံ့သည့် သယ်ယူအိတ်ပုံစံ။", "Paper cushioning": "စက္ကူကူရှင်", "Paper-based wrap and fill ideas for void protection and presentation.": "လွတ်နေရာကာကွယ်မှုနှင့် တင်ဆက်မှုအတွက် စက္ကူအခြေခံ ထုပ်ပိုး၊ ဖြည့်သွင်း အကြံဉာဏ်များ။", "Food container concept": "အစားအစာဘူး အယူအဆ", "Ask about this concept": "ဤအယူအဆအကြောင်း မေးမြန်းရန်", "These are illustrative concepts, not a statement of stock availability, certification or manufacturing capability. Specifications and suitability must be confirmed for each project.": "ဤအရာများသည် နမူနာအယူအဆများသာဖြစ်ပြီး လက်ကျန်ပစ္စည်း၊ အသိအမှတ်ပြုလက်မှတ် သို့မဟုတ် ထုတ်လုပ်နိုင်စွမ်းကို အာမခံခြင်းမဟုတ်ပါ။ ပရောဂျက်တစ်ခုချင်းစီအတွက် သတ်မှတ်ချက်နှင့် သင့်တော်မှုကို အတည်ပြုရပါမည်။",
    "OUR APPROACH": "ကျွန်ုပ်တို့၏ ချဉ်းကပ်ပုံ", "Start with the": "အရာအားလုံးကို", "whole picture.": "ခြုံငုံကြည့်ရှုခြင်းမှ စတင်ပါ။", "Packaging is more than the material it is made from. We look at the job it needs to do, how it moves, how people use it and what happens after.": "ထုပ်ပိုးမှုသည် ပြုလုပ်ထားသည့် ပစ္စည်းထက် ပိုမိုကျယ်ပြန့်ပါသည်။ ၎င်း၏လုပ်ဆောင်ချက်၊ သယ်ယူပုံ၊ လူများအသုံးပြုပုံနှင့် အသုံးပြုပြီးနောက် ဖြစ်ပျက်မည့်အရာများကို ကျွန်ုပ်တို့ စဉ်းစားပါသည်။", "PRODUCT": "ထုတ်ကုန်", "MATERIAL": "ပစ္စည်း", "LIFECYCLE": "ဘဝစက်ဝန်း", "PEOPLE": "လူများ", "GOOD": "ကောင်းမွန်သော", "DESIGN": "ဒီဇိုင်း", "Understand the need": "လိုအပ်ချက်ကို နားလည်ပါ", "Product, protection, handling and customer experience.": "ထုတ်ကုန်၊ ကာကွယ်မှု၊ ကိုင်တွယ်ပုံနှင့် ဖောက်သည်အတွေ့အကြုံ။",
    "A BETTER STARTING POINT": "ပိုမိုကောင်းမွန်သော အစပြုရာ", "Choose with": "ယုံကြည်မှုဖြင့်", "confidence.": "ရွေးချယ်ပါ။", "A useful packaging decision balances protection, cost, customer experience and what local waste systems can actually handle.": "အသုံးဝင်သော ထုပ်ပိုးမှုရွေးချယ်မှုသည် ကာကွယ်မှု၊ ကုန်ကျစရိတ်၊ ဖောက်သည်အတွေ့အကြုံနှင့် ဒေသတွင်း အမှိုက်စနစ်က ကိုင်တွယ်နိုင်မှုတို့ကို မျှတစေပါသည်။", "What does it protect?": "၎င်းက ဘာကို ကာကွယ်ပေးသလဲ။", "Consider weight, fragility, moisture, freshness and the journey your product takes.": "အလေးချိန်၊ ကွဲရှလွယ်မှု၊ စိုထိုင်းဆ၊ လတ်ဆတ်မှုနှင့် ထုတ်ကုန်သွားလာရမည့် ခရီးစဉ်ကို ထည့်သွင်းစဉ်းစားပါ။", "How will people use it?": "လူများက မည်သို့အသုံးပြုမည်နည်း။", "Think about opening, carrying, storing, reusing and returning the packaging.": "ထုပ်ပိုးမှုကို ဖွင့်ခြင်း၊ သယ်ခြင်း၊ သိမ်းဆည်းခြင်း၊ ပြန်သုံးခြင်းနှင့် ပြန်အပ်ခြင်းတို့ကို စဉ်းစားပါ။", "What happens next?": "နောက်တစ်ဆင့် ဘာဖြစ်မည်နည်း။", "Check whether reuse, recycling or composting options are available where customers live.": "ဖောက်သည်များနေထိုင်ရာတွင် ပြန်သုံးခြင်း၊ ပြန်လည်အသုံးချခြင်း သို့မဟုတ် ဆွေးမြေ့စေခြင်းတို့ ရရှိနိုင်မနိုင် စစ်ဆေးပါ။",
    "GOOD QUESTIONS": "မေးသင့်သော မေးခွန်းများ", "Things worth": "သိထားသင့်သော", "knowing.": "အချက်များ။", "Packaging choices are contextual. Here are a few principles to help start the conversation.": "ထုပ်ပိုးမှုရွေးချယ်မှုသည် အခြေအနေအပေါ် မူတည်ပါသည်။ ဆွေးနွေးမှုစတင်ရန် အခြေခံမူအချို့ကို ဖော်ပြထားပါသည်။", "Is paper packaging always more sustainable?": "စက္ကူထုပ်ပိုးမှုက အမြဲတမ်း ပိုမိုရေရှည်တည်တံ့ပါသလား။", "Not automatically. The answer depends on sourcing, manufacturing, transport, product protection, reuse and local recovery systems.": "အမြဲတမ်းတော့ မဟုတ်ပါ။ အဖြေသည် ရင်းမြစ်၊ ထုတ်လုပ်မှု၊ သယ်ယူပို့ဆောင်မှု၊ ထုတ်ကုန်ကာကွယ်မှု၊ ပြန်သုံးနိုင်မှုနှင့် ဒေသတွင်း ပြန်လည်ရယူစနစ်တို့အပေါ် မူတည်ပါသည်။", "Are compostable packages suitable everywhere?": "ဆွေးမြေ့နိုင်သော ထုပ်ပိုးမှုများသည် နေရာတိုင်းတွင် သင့်တော်ပါသလား။", "No. Some compostable materials need specific industrial facilities and may not break down in home compost or ordinary landfill conditions. Always check local infrastructure and certification.": "မဟုတ်ပါ။ အချို့ပစ္စည်းများသည် သီးသန့် စက်မှုဆွေးမြေ့စက်ရုံများ လိုအပ်ပြီး အိမ်တွင်းဆွေးမြေ့မှု သို့မဟုတ် ပုံမှန်အမှိုက်ပုံတွင် မဆွေးမြေ့နိုင်ပါ။ ဒေသတွင်း အခြေခံအဆောက်အအုံနှင့် အသိအမှတ်ပြုလက်မှတ်ကို အမြဲစစ်ဆေးပါ။", "Can I use reusable packaging for my product?": "ကျွန်ုပ်၏ထုတ်ကုန်အတွက် ပြန်သုံးနိုင်သော ထုပ်ပိုးမှုကို အသုံးပြုနိုင်ပါသလား။", "Potentially. It works best when the package is durable and there is a practical system for collection, cleaning, refill or return.": "အသုံးပြုနိုင်ခြေရှိပါသည်။ ထုပ်ပိုးမှုခိုင်ခံ့ပြီး စုဆောင်းခြင်း၊ သန့်ရှင်းခြင်း၊ ပြန်ဖြည့်ခြင်း သို့မဟုတ် ပြန်အပ်ခြင်းအတွက် လက်တွေ့ကျသောစနစ်ရှိပါက ပိုမိုထိရောက်ပါသည်။", "What information should I prepare?": "မည်သည့်အချက်အလက်များ ပြင်ဆင်ထားသင့်သနည်း။", "Start with your product dimensions and weight, protection needs, expected order volume, preferred look, budget range and delivery location.": "ထုတ်ကုန်အရွယ်အစားနှင့် အလေးချိန်၊ ကာကွယ်ရေးလိုအပ်ချက်၊ ခန့်မှန်းအော်ဒါပမာဏ၊ နှစ်သက်သည့်ပုံစံ၊ ဘတ်ဂျက်နှင့် ပို့ဆောင်မည့်နေရာတို့မှ စတင်ပါ။",
    "A SMALL STUDIO WITH A BIGGER QUESTION": "မေးခွန်းကြီးတစ်ခုကို စဉ်းစားနေသော စတူဒီယိုငယ်", "Can packaging do its job": "ထုပ်ပိုးမှုက ၎င်း၏တာဝန်ကို", "less impact?": "သက်ရောက်မှုနည်းစွာ လုပ်ဆောင်နိုင်မလား။", "EcoPack Studio is a space for exploring practical, thoughtful packaging choices. We bring curiosity to materials and clarity to decisions — helping businesses ask better questions before they package.": "EcoPack Studio သည် လက်တွေ့ကျပြီး စဉ်းစားချင့်ချိန်ထားသော ထုပ်ပိုးမှုရွေးချယ်စရာများကို လေ့လာရာနေရာဖြစ်သည်။ ပစ္စည်းများကို စူးစမ်းပြီး ဆုံးဖြတ်ချက်များကို ရှင်းလင်းစေကာ ထုပ်ပိုးမီ လုပ်ငန်းများ ပိုမိုကောင်းမွန်သော မေးခွန်းများ မေးနိုင်ရန် ကူညီပါသည်။", "Tell us what you're making": "သင်ဖန်တီးနေသည့်အရာကို ပြောပြပါ", "LET'S MAKE A BETTER CHOICE": "ပိုမိုကောင်းမွန်သော ရွေးချယ်မှုတစ်ခု ပြုလုပ်ကြပါစို့", "What are you": "မည်သည့်အရာကို", "looking to ": "ထုပ်ပိုးရန်", "package?": "စဉ်းစားနေပါသလဲ။", "Tell us about your product and packaging needs. Submit your packaging request securely. Our team can review it in the EcoPack Studio CRM and contact you by email.": "သင့်ထုတ်ကုန်နှင့် ထုပ်ပိုးမှုလိုအပ်ချက်များကို ပြောပြပါ။ ထုပ်ပိုးမှုတောင်းဆိုချက်ကို လုံခြုံစွာ ပေးပို့ပါ။ ကျွန်ုပ်တို့အဖွဲ့က EcoPack Studio CRM တွင် စစ်ဆေးပြီး အီးမေးလ်ဖြင့် ဆက်သွယ်ပါမည်။", "Enquiries: ": "စုံစမ်းရန်: ", "Your name *": "သင့်အမည် *", "Your email *": "သင့်အီးမေးလ် *", "Business / brand name": "လုပ်ငန်း / အမှတ်တံဆိပ်အမည်", "What are you packaging? *": "မည်သည့်အရာကို ထုပ်ပိုးမည်နည်း။ *", "Packaging type": "ထုပ်ပိုးမှုအမျိုးအစား", "Please select": "ရွေးချယ်ပါ", "Paper mailer / carton": "စက္ကူစာပို့အိတ် / သေတ္တာ", "Moulded-fibre insert": "ပုံသွင်းဖိုင်ဘာ အတွင်းခံ", "Reusable bag / container": "ပြန်သုံးနိုင်သော အိတ် / ဘူး", "Paper cushioning / wrap": "စက္ကူကူရှင် / ထုပ်ပိုးစက္ကူ", "Food packaging": "အစားအစာထုပ်ပိုးမှု", "Not sure — please advise": "မသေချာပါ — အကြံပေးပါ", "Other": "အခြား", "Approx. size": "ခန့်မှန်းအရွယ်အစား", "Estimated quantity": "ခန့်မှန်းအရေအတွက်", "Budget range (optional)": "ဘတ်ဂျက်အပိုင်းအခြား (မဖြစ်မနေမဟုတ်)", "Your estimated budget": "ခန့်မှန်းဘတ်ဂျက်", "Additional details": "အခြားအသေးစိတ်အချက်အလက်များ", "Share material preferences, delivery location, timeline or any other requirements.": "နှစ်သက်သည့်ပစ္စည်း၊ ပို့ဆောင်မည့်နေရာ၊ အချိန်ဇယား သို့မဟုတ် အခြားလိုအပ်ချက်များကို ဖော်ပြပါ။", "Submit packaging request": "ထုပ်ပိုးမှုတောင်းဆိုချက် ပေးပို့ရန်", "Your enquiry is stored in our CRM so our team can follow up. Please do not submit sensitive personal information.": "သင့်စုံစမ်းချက်ကို ကျွန်ုပ်တို့အဖွဲ့ ဆက်လက်ဆောင်ရွက်နိုင်ရန် CRM တွင် သိမ်းဆည်းပါသည်။ အရေးကြီးသော ကိုယ်ရေးအချက်အလက်များကို မပေးပို့ပါနှင့်။", "Thoughtful packaging. Practical choices.": "စဉ်းစားဖန်တီးထားသော ထုပ်ပိုးမှု။ လက်တွေ့ကျသော ရွေးချယ်မှုများ။", "PRIVATE CRM": "သီးသန့် CRM", "Open enquiries": "ဖွင့်ထားသော စုံစမ်းချက်များ", "Customers": "ဖောက်သည်များ", "Active orders": "ဆောင်ရွက်ဆဲ အော်ဒါများ", "Payments received": "လက်ခံရရှိသော ငွေပေးချေမှုများ", "Enquiries": "စုံစမ်းချက်များ", "Products": "ထုတ်ကုန်များ", "Quotations": "ဈေးနှုန်းကမ်းလှမ်းချက်များ", "Orders": "အော်ဒါများ", "Payments": "ငွေပေးချေမှုများ", "Follow-ups": "နောက်ဆက်တွဲ ဆက်သွယ်မှုများ", "Back to public website": "အများပြည်သူသုံး ဝဘ်ဆိုက်သို့ ပြန်သွားရန်"
  };
  const style = document.createElement("style");
  style.textContent = 'body.lang-my, body.lang-my button, body.lang-my input, body.lang-my textarea, body.lang-my select { font-family: "Noto Sans Myanmar", "DM Sans", sans-serif !important; } body.lang-my { line-height: 1.8; } .language-switch { border: 1px solid currentColor; border-radius: 999px; background: transparent; color: inherit; padding: 8px 12px; font: inherit; cursor: pointer; white-space: nowrap; } @media(max-width:760px){.language-switch{margin:8px 0}}';
  document.head.appendChild(style);
  const font = document.createElement("link");
  font.rel = "stylesheet";
  font.href = "https://fonts.googleapis.com/css2?family=Noto+Sans+Myanmar:wght@400;500;600;700&display=swap";
  document.head.appendChild(font);

  const button = document.createElement("button");
  button.type = "button";
  button.className = "language-switch";
  button.setAttribute("aria-label", "Switch website language");
  button.textContent = "မြန်မာ";
  if (nav) nav.appendChild(button);

  const textNodes = [];
  const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
  while (walker.nextNode()) {
    const node = walker.currentNode;
    if (node.parentElement && !node.parentElement.closest("script,style")) textNodes.push({ node, english: node.nodeValue });
  }
  const defaultTitle = document.title;
  let isMyanmar = false;
  const applyLanguage = (toMyanmar) => {
    isMyanmar = toMyanmar;
    document.documentElement.lang = isMyanmar ? "my" : "en";
    document.body.classList.toggle("lang-my", isMyanmar);
    for (const item of textNodes) {
      const raw = item.english;
      const key = raw.trim();
      const translated = isMyanmar && Object.prototype.hasOwnProperty.call(my, key) ? my[key] : key;
      item.node.nodeValue = raw.replace(key, translated);
    }
    document.title = isMyanmar ? "EcoPack Studio — ပတ်ဝန်းကျင်ထိခိုက်မှုနည်းသော ထုပ်ပိုးမှု" : defaultTitle;
    const description = document.querySelector('meta[name="description"]');
    if (description) description.content = isMyanmar ? "စဉ်းစားဖန်တီးထားသော စက္ကူ၊ ပြန်သုံးနိုင်သောနှင့် ဆွေးမြေ့နိုင်သော ထုပ်ပိုးမှု အယူအဆများကို လေ့လာပါ။" : "Explore thoughtful paper, reusable and compostable packaging concepts. Make practical packaging choices with EcoPack Studio.";
    button.textContent = isMyanmar ? "English" : "မြန်မာ";
    button.setAttribute("aria-pressed", String(isMyanmar));
  };
  button.addEventListener("click", () => applyLanguage(!isMyanmar));
  try {
    const saved = localStorage.getItem("ecopack-language");
    if (saved === "my") applyLanguage(true);
    button.addEventListener("click", () => localStorage.setItem("ecopack-language", isMyanmar ? "my" : "en"));
  } catch (_) {
    // Language switching still works when browser storage is unavailable.
  }
})();
