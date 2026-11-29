/* ==========================================================================
   MALIK DATA CENTRE — Tool page content
   Each "family" becomes one page at /tools/<slug>/
   Prices, durations and access types are NOT written here: they are read
   live from TOOLS_DATABASE in index.js (single source of truth).
   To add a new tool page: add its catalog ids to a family below (or create a
   new family), then run:  node build-pages.js
   "aliases" = older/duplicate catalog ids that should link to the page but are
   not shown in its plan table.
   ========================================================================== */

module.exports = [
  {
    slug: "chatgpt-go", logo: "openai.svg", name: "ChatGPT Go", cat: "ai-chat", icon: "fa-solid fa-comments",
    ids: ["chatgpt-go-6m", "chatgpt-go-3m"], official: "https://chatgpt.com/",
    intro: "ChatGPT Go is OpenAI's lower-cost paid plan, with higher message, upload and image limits than the free tier. We set it up for you without an international credit card, wherever you are.",
    bestFor: ["Students writing assignments, notes and summaries", "Freelancers drafting proposals, emails and client copy", "Anyone who keeps hitting the free-plan limit"],
    included: ["Higher daily message limits than ChatGPT Free", "More file uploads and image generations", "Longer memory and context for ongoing work", "Custom GPTs and Projects", "Setup guide sent on WhatsApp after activation"],
    faqs: [
      ["What is the difference between ChatGPT Go and ChatGPT Plus?", "Go is the budget tier: generous limits for everyday writing, study and research. Plus adds higher limits and more advanced models. For most students and freelancers, Go is enough."],
      ["Is this plan shared or private?", "Check the access type shown in the plan table above before ordering. If you need a private setup, ask on WhatsApp and we will confirm what is available today."]
    ],
    related: ["chatgpt-plus", "chatgpt-business", "gemini-pro"]
  },
  {
    slug: "chatgpt-plus", logo: "openai.svg", name: "ChatGPT Plus", cat: "ai-chat", icon: "fa-solid fa-comments",
    ids: ["chatgpt-plus-1m"], official: "https://chatgpt.com/",
    intro: "ChatGPT Plus is OpenAI's full personal plan: the latest models, higher limits, image generation, custom GPTs and advanced voice mode. We sell it for Rs 2,800 for 1 month with a 25-day warranty, set up for you without an international credit card, wherever you are.",
    bestFor: ["Professionals who use ChatGPT all day for paid work", "Writers, marketers and researchers who keep hitting free or Go limits", "Anyone who wants the newest OpenAI models and the full feature set"],
    included: ["Full ChatGPT Plus access for 1 month", "Latest OpenAI models with higher limits", "Image generation and file uploads", "Custom GPTs and Projects", "Advanced voice mode", "25-day warranty with WhatsApp support"],
    faqs: [
      ["How much is ChatGPT Plus here?", "Rs 2,800 for 1 month, with a 25-day warranty. That is the full price you pay us — no card charges, conversion markup or tax added on top."],
      ["What is the difference between ChatGPT Plus and ChatGPT Go?", "Go is the budget tier: generous limits for everyday writing, study and research at Rs 2,200 for 6 months. Plus adds the latest models, higher limits and the full feature set for one month. If ChatGPT is a core work tool, Plus is the one to buy."],
      ["Do I need an international credit card?", "No. Pay with EasyPaisa, JazzCash, NayaPay, UPaisa, Meezan Bank or bank transfer in Pakistan, or with USDT from any other country."]
    ],
    related: ["chatgpt-go", "chatgpt-business", "gemini-pro"]
  },
  {
    slug: "chatgpt-business", logo: "openai.svg", name: "ChatGPT Business", cat: "ai-chat", icon: "fa-solid fa-briefcase",
    ids: ["chatgpt-business-1m", "chatgpt-business-1m-slot"], official: "https://chatgpt.com/",
    intro: "ChatGPT Business is OpenAI's team plan, sold here as a ready-made 1-month account with a 1-day warranty. It is not the same product as ChatGPT Go.",
    bestFor: ["Small teams that want a Business workspace", "Freelancers who need more than the Go plan for a month", "Anyone who wants a short trial before a longer plan"],
    included: ["ChatGPT Business workspace", "1-month ready-made account", "1-day warranty", "Setup help on WhatsApp"],
    faqs: [["Is this ChatGPT Go?", "No. Go is the lower personal plan. Business is a separate workspace account for one month."]],
    related: ["chatgpt-go", "gemini-pro", "claude-api-tokens"]
  },
  {
    slug: "gemini-plus", logo: "google-gemini.svg", name: "Gemini Plus", cat: "ai-chat", icon: "fa-solid fa-star-of-life",
    ids: ["gemini-plus-12m-link", "gemini-plus-6m-link"], official: "https://gemini.google.com/",
    intro: "Gemini Plus is Google's lower-cost Gemini plan, delivered here as an activation link for 6 or 12 months. It is a different product from Gemini Pro on your own Gmail.",
    bestFor: ["Students who want Gemini without the Pro plan", "Anyone who can use an activation link", "Buyers comparing a short plan with a full year"],
    included: ["Gemini Plus access via an activation link", "12-month plan", "6-month plan", "Setup steps on WhatsApp"],
    faqs: [
      ["Is this the same as Gemini Pro?", "No. Gemini Pro on this store is activated on your own Gmail. Gemini Plus is a separate plan delivered as a link."],
      ["Which length should I pick?", "The 12-month link is the lower price. The 6-month link is the shorter plan. Both are ordered from the plans above."]
    ],
    related: ["gemini-pro", "chatgpt-go", "google-ai-ultra"]
  },
  {
    slug: "gemini-pro", logo: "google-gemini.svg", name: "Gemini Pro (Google AI Pro)", cat: "ai-chat", icon: "fa-solid fa-star-of-life",
    ids: ["gemini-pro-12m", "gemini-pro-2y-yt-1m"], official: "https://gemini.google.com/",
    intro: "Google's Gemini Pro plan bundles a stronger Gemini model with Google Drive storage and Gemini inside Gmail, Docs and Sheets. Our long-duration plans are one of the lowest monthly cost ways to use Google AI.",
    bestFor: ["Students and researchers who live in Google Docs and Drive", "Anyone who needs large file and long-document analysis", "Families who also want extra cloud storage"],
    included: ["Gemini Pro model access in the Gemini app", "Gemini in Gmail, Docs, Sheets and Slides", "Deep Research and long-context file analysis", "Google One cloud storage (see plan for size)", "AI credits for image and video tools (see plan)"],
    faqs: [
      ["Is it activated on my own Gmail?", "Yes. Both Gemini plans are activated on your own Google account, so your chats and files stay in your account."],
      ["Why is the 1-year plan so affordable?", "This is a promotional plan activated on your own Google email. Ask on WhatsApp for current availability, because promotional stock changes often."]
    ],
    related: ["google-ai-ultra", "chatgpt-go", "notion-business"]
  },
  {
    slug: "google-ai-ultra", logo: "google.svg", name: "Google AI Ultra", cat: "ai-chat", icon: "fa-brands fa-google",
    ids: ["google-veo3-extension-ultra", "google-ai-ultra-shared-1m", "google-veo3-ultra-5x", "google-ai-ultra-25k-slot", "google-veo3-ultra-20x"], official: "https://one.google.com/about/google-ai-plans/",
    intro: "Google AI Ultra is Google's top AI tier: Gemini Ultra, Veo video generation, Flow and the highest usage limits. We offer five ways in, from the budget Veo 3 Extension plan and a shared base to the 20X Full Max Ultra Plan for heavy Veo 3 video work.",
    bestFor: ["Video creators who need Veo and Flow for ads, reels and shorts", "Agencies producing AI video at volume", "Power users who need the highest Gemini limits"],
    included: ["Gemini Ultra and the highest Gemini usage limits", "Veo video generation inside Gemini and Flow", "Google Antigravity and other Ultra features", "AI credits (amount depends on the plan you pick)", "Full warranty for the stated plan period"],
    faqs: [
      ["What is the difference between the Extension plan, Shared Base, Flow Ultra 5x, Flow Ultra 20x and the 25k Slot?", "The Extension Based Ultra plan is the lowest-cost official way in to Veo 3. Shared Base is the cheapest way to try Ultra features on a shared account. The Flow Ultra 5x plan is the smaller Ultra tier, with Veo 3 and 5x Flow usage. The 20X Full Max Ultra Plan is the full, maximum Ultra tier: Veo 3 with 20x Flow usage, Google Antigravity and all Ultra features. The 25k Credits Slot is a dedicated slot for very heavy usage."],
      ["How is the Flow Ultra 20x plan delivered?", "Message us on WhatsApp after ordering. We send the access details and setup steps, and help you until Veo 3 and Flow are working."]
    ],
    proof: {
      image: "review-veo3-ultra-45k.webp",
      alt: "WhatsApp proof of Veo 3 Ultra 45K credits delivered by Malik Data Centre",
      label: "Veo 3 Ultra 45K Credits delivered on customer's email",
      quote: "Veo 3 Ultra with 45K credits activated directly on the customer's own email."
    },
    related: ["gemini-pro", "higgsfield", "kling-ai"]
  },
  {
    slug: "google-storage", logo: "google.svg", name: "Google Storage 5TB", cat: "vpn-security", icon: "fa-brands fa-google-drive",
    ids: ["google-storage-5tb-18m"], official: "https://one.google.com/",
    extraKeywords: "Google Drive storage Pakistan, buy Google storage, 5TB Google storage price, Google Photos storage, Gmail storage full, Google One storage Pakistan",
    intro: "A storage-only Google plan: 5TB of Google space for 18 months, with no AI subscription attached. Buy it when your Drive, Gmail or Google Photos is full and all you need is room.",
    bestFor: ["Photographers and video creators storing large files", "Families backing up photos and videos in Google Photos", "Businesses whose Gmail and Drive have run out of space"],
    included: ["5TB of Google storage", "18 months of validity in one payment", "Storage shared across Google Drive, Gmail and Google Photos", "No AI plan or bundle required", "Setup help on WhatsApp"],
    faqs: [
      ["Is this the same as Gemini Pro or Google AI Pro?", "No. This is storage only: 5TB of Google space for 18 months. It does not add Gemini AI features. If you want Gemini with storage, see our Gemini Pro plans."],
      ["Where does the 5TB show up?", "Google storage is one pool shared by Drive, Gmail and Google Photos, so the 5TB covers files, email attachments and photo backups together."],
      ["How long does the plan last?", "18 months from activation, paid once at Rs 4,500. There is no monthly bill from us."]
    ],
    related: ["gemini-pro", "google-ai-ultra", "microsoft-office-365"]
  },
  {
    slug: "pubg-uc", logo: "pubg.svg", name: "PUBG UC", cat: "entertainment", icon: "fa-solid fa-gamepad",
    ids: ["pubg-uc-475"], official: "https://www.pubgmobile.com/",
    extraKeywords: "PUBG UC Pakistan, buy PUBG UC, PUBG UC price in Pakistan, PUBG Mobile UC top up, cheap UC Pakistan, PUBG UC 475",
    intro: "PUBG Mobile UC (Unknown Cash) for your own account: 475 UC for Rs 1,650, topped up directly into your PUBG account. We only need your PUBG Player ID (your account number) — no login, no password and no other details.",
    bestFor: ["PUBG Mobile players who want UC for skins, crates and the Royale Pass", "Players who do not want to share their account login with anyone", "Anyone in Pakistan who cannot pay in the in-game store directly"],
    included: ["475 UC credited to your own PUBG account", "Only your PUBG Player ID needed — never your login or password", "Order confirmed and delivered over WhatsApp", "Pay with EasyPaisa, JazzCash, NayaPay, UPaisa, Meezan Bank, bank transfer or USDT"],
    faqs: [
      ["What do you need from me to deliver the UC?", "Only your PUBG Player ID — the account number shown in your PUBG Mobile profile. We never ask for your login, password or any other account access."],
      ["How much UC do I get and what does it cost?", "475 UC for Rs 1,650. That is the full price you pay us — no extra charges on top."],
      ["How is the UC delivered?", "Once your payment and Player ID are confirmed on WhatsApp, the UC is topped up directly into your PUBG account and we confirm it with you on WhatsApp."]
    ],
    related: ["capcut-pro", "canva-pro", "chatgpt-go"]
  },
  {
    slug: "antigravity", logo: "google.svg", name: "Google Antigravity", cat: "ai-coding", icon: "fa-solid fa-rocket",
    ids: ["antigravity-18m", "antigravity-12m"], official: "https://antigravity.google/",
    extraKeywords: "Google Antigravity Pakistan, buy Antigravity, Antigravity price in Pakistan, Antigravity standalone plan",
    intro: "Google Antigravity on its own, without buying a Google AI Ultra bundle. Pick the 18-month plan or the 1-year plan; both are standalone Antigravity access for clients who only want Antigravity.",
    bestFor: ["Developers who want Antigravity's agentic coding workspace", "Buyers who only need Antigravity, not the full Ultra bundle", "Builders testing AI agents on real projects"],
    included: ["Google Antigravity access", "18-month or 1-year plan (see plans above)", "Standalone: no Google AI Ultra bundle required", "Setup help on WhatsApp"],
    faqs: [
      ["Is this the same as Google AI Ultra?", "No. Antigravity is also included inside Google AI Ultra, but this listing is Antigravity on its own. Buy it when Antigravity is the only thing you need."],
      ["Which length should I pick?", "The 18-month plan is Rs 4,300 and works out cheaper per month. The 1-year plan is Rs 3,500 if you want the shorter commitment."]
    ],
    related: ["google-ai-ultra", "gemini-pro", "cursor-pro"]
  },
  {
    slug: "super-grok", logo: "grok.svg", name: "SuperGrok + X Premium+", cat: "ai-chat", icon: "fa-brands fa-x-twitter",
    ids: ["grok-1m", "grok-bot-premium-1m", "grok-heavy-1m"], official: "https://x.ai/grok",
    intro: "X Premium+ includes SuperGrok, xAI's assistant with real-time X search, plus the blue verification badge and an ad-free X experience. Pick Grok Premium or Grok Bot + Grok Premium for everyday use, or Grok Heavy for xAI's most powerful model and the highest limits.",
    bestFor: ["Creators and brands growing on X", "Anyone who wants Grok with live X search", "Users who want the blue badge and ad-free timeline"],
    included: ["Grok AI assistant with real-time X search", "Blue verification badge and ad-free X on the Grok Premium plans", "Grok Heavy: xAI's most powerful model and the highest limits", "Activated on your own account", "Warranty for the stated plan period"],
    faqs: [
      ["When does the blue badge appear?", "The badge depends on X's own review after Premium+ is active, which usually completes within a short time. We will guide you on WhatsApp if your profile needs changes first."],
      ["Do I need to share my X password?", "Activation is done on your account. We never need your email password. Follow the setup steps we send on WhatsApp."]
    ],
    related: ["chatgpt-go", "gemini-pro", "linkedin-premium"]
  },
  {
    slug: "vidiq-max", logo: "vidiq.webp", name: "vidIQ Max", cat: "video-audio", icon: "fa-solid fa-chart-line",
    ids: ["vidiq-max", "vidiq-boost-1m"], official: "https://vidiq.com/",
    intro: "vidIQ is a YouTube growth tool used by creators to find video ideas, research keywords and optimise titles, descriptions and tags. Max is vidIQ's top plan, with its full set of research and AI tools.",
    bestFor: ["YouTubers who want more views from search and suggested videos", "New channels looking for video ideas that can rank", "Agencies managing several YouTube channels"],
    included: ["vidIQ Max plan features", "Keyword research with search volume and competition scores", "AI video ideas, titles and descriptions", "Competitor and trending video tracking", "Setup help on WhatsApp"],
    faqs: [
      ["Does vidIQ work with my own YouTube channel?", "Yes. vidIQ connects to your YouTube channel to show channel analytics and suggestions. We guide you through the setup on WhatsApp."],
      ["Is vidIQ allowed by YouTube?", "Yes. vidIQ is a YouTube-certified tool and works through YouTube's official access."]
    ],
    related: ["youtube-premium", "capcut-pro", "canva-pro"]
  },
  {
    slug: "capcut-pro", logo: "capcut.webp", name: "CapCut Pro", cat: "creative", icon: "fa-solid fa-scissors",
    ids: ["capcut-pro-1m", "capcut-pro-3m", "capcut-pro-6m", "capcut-pro", "capcut-team-1m", "capcut-team-6m", "capcut-pro-all-plans"], official: "https://www.capcut.com/",
    intro: "CapCut Pro unlocks premium effects, AI editing tools and higher-quality exports in the most popular short-video editor. Our plans run on 2 devices, so you can edit on your phone and PC.",
    bestFor: ["TikTok, Reels and YouTube Shorts creators", "Freelance video editors on a budget", "Small businesses making product videos"],
    included: ["Pro effects, filters and transitions", "AI tools such as auto captions and background removal", "High-resolution exports", "2 devices on the shared-login plans", "Warranty for the stated plan period"],
    faqs: [
      ["How many devices does CapCut Pro work on?", "The 1, 3 and 6 month plans work on 2 devices (phone, PC or tablet). The private monthly activation is set up on your own account."],
      ["Will my existing projects stay safe?", "On the private activation, yes. On shared-login plans, export or back up important projects to your device."]
    ],
    related: ["canva-pro", "adobe-creative-cloud", "picsart-pro"]
  },
  {
    slug: "canva-pro", logo: "canva.svg", name: "Canva Pro", cat: "creative", icon: "fa-solid fa-palette",
    ids: ["canva-yearly", "canva-pro-1y", "canva-admin"], official: "https://www.canva.com/",
    intro: "Canva Pro gives you premium templates, the full stock library, brand kits, background remover and Canva's AI tools. Our yearly plan is activated on your own email, and the Admin Panel option lets resellers and teams add members.",
    bestFor: ["Social media managers and small businesses", "Students making presentations and posters", "Teams and resellers who need to manage many members"],
    included: ["Premium templates, photos, videos and elements", "Background remover and Magic resize", "Brand Kit with your logos, colours and fonts", "Canva AI tools (Magic Studio)", "Activated on your own email (yearly plan)"],
    faqs: [
      ["What is the Canva Admin Panel?", "It gives you admin access to a Canva team so you can invite and manage members. It suits agencies, institutes and resellers."],
      ["Will my designs stay private?", "Yes. On the yearly plan you join on your own email, and your designs stay in your own Canva account."]
    ],
    related: ["adobe-creative-cloud", "capcut-pro", "gamma-pro"]
  },
  {
    slug: "adobe-creative-cloud", logo: "adobecreativecloud.svg", name: "Adobe Creative Cloud", cat: "creative", icon: "fa-solid fa-pen-nib",
    ids: ["adobe-3m", "adobe-cc-4m", "adobe-6m", "adobe-12m"], official: "https://www.adobe.com/creativecloud.html",
    intro: "The full Adobe Creative Cloud bundle includes Photoshop, Illustrator, Premiere Pro, After Effects, Acrobat and Firefly AI. Pick a 3, 4, 6 or 12 month plan instead of paying Adobe's full dollar price every month.",
    bestFor: ["Graphic designers and video editors", "Design students learning industry tools", "Agencies that need Photoshop and Premiere daily"],
    included: ["Photoshop, Illustrator, InDesign and Lightroom", "Premiere Pro and After Effects", "Acrobat Pro PDF editing", "Firefly generative AI features", "Desktop and mobile apps"],
    faqs: [
      ["Do I get all Adobe apps?", "The full bundle plans include the complete Creative Cloud app suite. Confirm the exact plan on WhatsApp if you need a specific app."],
      ["Which duration should I choose?", "If you use Adobe every day, the 12-month plan gives the lowest monthly cost. For a single project, start with 3 or 4 months."]
    ],
    related: ["canva-pro", "capcut-pro", "picsart-pro"]
  },
  {
    slug: "cursor-pro", logo: "cursor.svg", name: "Cursor Pro", cat: "ai-coding", icon: "fa-solid fa-code",
    ids: ["cursor-pro", "cursor-pro-3m", "cursor-pro-12m", "cursor-grok-bundle", "cursor-pro-plus-grok-1m"], official: "https://cursor.com/",
    intro: "Cursor is an AI code editor built on VS Code, with agent mode, codebase-aware chat and smart autocomplete. Cursor Pro raises the usage limits so you can code with AI all day.",
    bestFor: ["Software developers and freelancers", "CS students building projects", "Startups shipping fast with a small team"],
    included: ["Higher agent and chat usage limits", "Unlimited tab autocomplete", "Access to frontier coding models", "Works with your existing VS Code extensions", "Private account"],
    faqs: [
      ["Monthly or yearly?", "Try the monthly plan first. If Cursor becomes your main editor, the yearly plan costs much less per month."],
      ["Will my code stay private?", "Yes. It is a private account, so your projects and chat history are only visible to you."]
    ],
    related: ["replit-core", "lovable-pro", "claude-api-tokens"]
  },
  {
    slug: "lovable-pro", logo: "lovable.webp", name: "Lovable Pro", cat: "ai-coding", icon: "fa-solid fa-heart",
    ids: ["lovable-200", "lovable-400", "lovable-600", "lovable-pro-100-1m", "lovable-pro-100-3m", "lovable-lite-12m"], official: "https://lovable.dev/",
    intro: "Lovable builds full web apps from plain-English prompts, with a database, login and one-click publishing. Choose Pro with 100, 200, 400 or 600 credits, or the yearly Lite plan with 300 credits.",
    bestFor: ["Founders building an MVP without a dev team", "Freelancers delivering client websites fast", "Non-coders turning ideas into working apps"],
    included: ["Monthly Lovable Pro credits (200, 400 or 600)", "Private projects and custom domains", "Supabase database and auth integration", "GitHub sync", "Activated on your own email"],
    faqs: [
      ["How many credits do I need?", "Small landing pages need roughly 200 credits a month. Full apps with many revisions are better on 400 or 600."],
      ["Credits khatam ho jayein to?", "Message us on WhatsApp and we will suggest a top-up or a higher plan."]
    ],
    related: ["cursor-pro", "replit-core", "n8n-starter"]
  },
  {
    slug: "replit-core", logo: "replit.svg", name: "Replit Core", cat: "ai-coding", icon: "fa-solid fa-terminal",
    ids: ["replit-core-12m", "replit-core-100", "replit-core-1m"], aliases: ["replit-core"], official: "https://replit.com/",
    intro: "Replit Core gives you the Replit Agent, more compute and private deployments in a browser-based coding environment. Choose the yearly plan, a 1-month account, or a ready-made account pre-loaded with $100 of credits.",
    bestFor: ["Developers who code from any device in the browser", "Students learning to program", "Builders using Replit Agent to ship apps"],
    included: ["Replit Agent access", "More compute and storage", "Private apps and deployments", "Monthly usage credits", "Private or ready-made account (see plan)"],
    faqs: [
      ["What is the $100 top-up plan?", "It is a ready-made Replit account that already has $100 of credits loaded, which suits heavy Agent usage."],
      ["Replit or Cursor?", "Replit runs fully in the browser and deploys for you. Cursor is a desktop editor for working on your own codebase. See our comparison page."]
    ],
    related: ["cursor-pro", "lovable-pro", "warp-build"]
  },
  {
    slug: "n8n-starter", logo: "n8n.svg", name: "n8n Starter Cloud", cat: "ai-coding", icon: "fa-solid fa-diagram-project",
    ids: ["n8n-starter-12m"], aliases: ["n8n-starter"], official: "https://n8n.io/",
    intro: "n8n is a workflow automation platform for connecting apps, APIs and AI agents. The Starter Cloud plan is hosted by n8n, so you build automations without managing a server.",
    bestFor: ["Agencies building WhatsApp, email and CRM automations", "Businesses automating lead capture and follow-ups", "Developers building AI agents"],
    included: ["Hosted n8n cloud workspace", "Visual workflow builder", "Hundreds of app integrations", "AI agent and LLM nodes", "Private account for 12 months"],
    faqs: [
      ["Can you build the automation for me?", "Yes. See our AI Automation Services page, or ask on WhatsApp for a quote."]
    ],
    related: ["gumloop-pro", "lovable-pro", "claude-api-tokens"]
  },
  {
    slug: "gumloop-pro", logo: "gumloop.webp", name: "Gumloop Pro", cat: "ai-coding", icon: "fa-solid fa-infinity",
    ids: ["gumloop-pro-12m"], official: "https://www.gumloop.com/",
    intro: "Gumloop is a no-code AI automation builder for scraping, data enrichment and AI workflows. The Pro plan is activated on your email for 12 months.",
    bestFor: ["Marketers automating research and lead lists", "Operations teams with repetitive data tasks", "No-code builders"],
    included: ["Pro workflow credits", "AI nodes for summarising, classifying and writing", "Web scraping and data enrichment", "Integrations with Sheets, Slack and more", "Activated on your own email"],
    faqs: [["Gumloop or n8n?", "Gumloop is easier for non-technical users. n8n is more flexible for developers and complex automations."]],
    related: ["n8n-starter", "manus-ai", "notion-business"]
  },
  {
    slug: "warp-build", logo: "warp.svg", name: "Warp Build CI/CD", cat: "ai-coding", icon: "fa-solid fa-gears",
    ids: ["warp-build-12m"], aliases: ["warp-build"], official: "https://www.warpbuild.com/",
    intro: "WarpBuild provides faster, cheaper GitHub Actions runners for CI/CD pipelines. The 12-month plan suits teams that want quicker builds and tests.",
    bestFor: ["Development teams on GitHub Actions", "Startups cutting CI build times", "DevOps engineers"],
    included: ["Faster GitHub Actions runners", "Linux, Windows and ARM runner options", "Caching for quicker builds", "12-month premium plan"],
    faqs: [["How is it set up?", "You point your GitHub Actions workflows to WarpBuild runners. We share the setup steps on WhatsApp after activation."]],
    related: ["cursor-pro", "replit-core", "n8n-starter"]
  },
  {
    slug: "wispr-flow", logo: "wispr-flow.webp", name: "Wispr Flow Pro", cat: "ai-coding", icon: "fa-solid fa-microphone-lines",
    ids: ["whisper-flow-12m"], aliases: ["wispr-flow"], official: "https://wisprflow.ai/",
    intro: "Wispr Flow turns your voice into clean, formatted text in any app, much faster than typing. Pro removes the weekly word limit.",
    bestFor: ["Writers and content creators", "Developers dictating prompts and docs", "Anyone who types for hours every day"],
    included: ["Unlimited dictation on Pro", "Works in any app on Mac, Windows and iPhone", "Auto-formatting and filler-word removal", "Multi-language dictation", "12-month plan"],
    faqs: [["Does it work in Urdu?", "Wispr Flow supports many languages. Test it on the free version with your language first, then upgrade."]],
    related: ["grammarly-pro", "chatgpt-go", "notion-business"]
  },
  {
    slug: "manus-ai", logo: "manus.svg", name: "Manus Pro", cat: "ai-chat", icon: "fa-solid fa-robot",
    ids: ["manus-pro", "manus-pro-1m"], official: "https://manus.im/",
    intro: "Manus is an autonomous AI agent that researches, browses, writes and builds deliverables for you from start to finish. The Pro plan is a private 12-month account.",
    bestFor: ["Researchers and analysts", "Business owners who delegate long research tasks", "Content teams producing reports"],
    included: ["Pro agent credits", "Web browsing and research tasks", "Reports, slides and file outputs", "Private account for 12 months"],
    faqs: [["Manus or ChatGPT?", "ChatGPT is a chat assistant. Manus works more like an agent that completes multi-step tasks on its own."]],
    related: ["chatgpt-go", "gumloop-pro", "gamma-pro"]
  },
  {
    slug: "gamma-pro", logo: "gamma.svg", name: "Gamma Pro", cat: "creative", icon: "fa-solid fa-display",
    ids: ["gamma-pro", "gamma-pro-1m"], official: "https://gamma.app/",
    intro: "Gamma creates presentations, documents and simple websites from a prompt, with modern design built in. Pro removes the watermark and unlocks more AI generation.",
    bestFor: ["Students preparing presentations", "Founders building pitch decks", "Trainers and teachers"],
    included: ["Unlimited AI generations on Pro", "No Gamma branding", "PDF and PowerPoint export", "Custom fonts and themes", "Monthly and 12-month plans"],
    faqs: [["Can I export to PowerPoint?", "Yes. Gamma Pro exports to PDF and PowerPoint."]],
    related: ["canva-pro", "manus-ai", "notion-business"]
  },
  {
    slug: "notion-business", logo: "notion.svg", name: "Notion Business", cat: "creative", icon: "fa-solid fa-note-sticky",
    ids: ["notion-business-12m", "notion-business-3m"], official: "https://www.notion.com/",
    intro: "Notion Business adds Notion AI, advanced permissions and team features to the all-in-one workspace for notes, docs, wikis and projects.",
    bestFor: ["Teams running projects and wikis", "Students organising notes", "Agencies managing clients"],
    included: ["Notion AI", "Unlimited pages and blocks", "Advanced sharing and permissions", "Workspace activation for 3 or 12 months"],
    faqs: [["Can my existing workspace be upgraded?", "Ask on WhatsApp before ordering. We will confirm whether we upgrade your workspace or set up a new one."]],
    related: ["gamma-pro", "grammarly-pro", "microsoft-office-365"]
  },
  {
    slug: "grammarly-pro", logo: "grammarly.svg", name: "Grammarly Pro", cat: "creative", icon: "fa-solid fa-spell-check",
    ids: ["grammarly-pro-12m", "grammarly-pro-1m"], official: "https://www.grammarly.com/",
    intro: "Grammarly Pro checks grammar, clarity, tone and plagiarism, and rewrites full sentences with AI. It works in your browser, Word, Gmail and most apps.",
    bestFor: ["Students writing essays and theses", "Freelancers writing for international clients", "Professionals writing English emails"],
    included: ["Advanced grammar and clarity suggestions", "Tone adjustments and full-sentence rewrites", "Plagiarism checker", "Generative AI prompts", "Activated on your own email for 12 months"],
    faqs: [["Does it work in both Word and Chrome?", "Yes. Grammarly works in the browser extension, desktop app, Microsoft Word and mobile keyboard."]],
    related: ["wispr-flow", "chatgpt-go", "coursera-plus"]
  },
  {
    slug: "elevenlabs-creator", logo: "elevenlabs.svg", name: "ElevenLabs Creator", cat: "video-audio", icon: "fa-solid fa-wave-square",
    ids: ["elevenlabs-creator-1m", "elevenlabs-creator-1m-link", "elevenlabs-creator", "elevenlabs-creator-3m"], official: "https://elevenlabs.io/",
    intro: "ElevenLabs is the leading AI voice platform for natural text-to-speech, voice cloning and dubbing. The Creator plan includes commercial use and professional voice cloning.",
    bestFor: ["YouTube faceless channels and narrators", "Ad and explainer video makers", "Audiobook and podcast creators"],
    included: ["Creator-tier monthly character credits", "Professional voice cloning", "Commercial usage rights", "AI dubbing in many languages", "Private 1-month, 3-month and 12-month accounts, plus a separate 1-month activation link"],
    faqs: [["Are Urdu or Hindi voices available?", "ElevenLabs supports many languages, including Hindi. Test your script in the free version first."]],
    related: ["heygen", "cinem-ai", "capcut-pro"]
  },
  {
    slug: "heygen", logo: "heygen.webp", name: "HeyGen Creator", cat: "video-audio", icon: "fa-solid fa-user-astronaut",
    ids: ["heygen-200", "heygen-creator-1m"], official: "https://www.heygen.com/",
    intro: "HeyGen creates talking-avatar videos from a script, translates videos with lip-sync and builds a digital twin of you. The Creator plan suits regular content production.",
    bestFor: ["Faceless YouTube and TikTok channels", "Course creators and trainers", "Marketers making multilingual ads"],
    included: ["Avatar video generation credits", "Video translation with lip-sync", "Custom avatar (digital twin)", "200-credit pack or a separate 1-month Creator account"],
    faqs: [["How many videos can I make with 200 credits?", "It depends on video length and features. Share your planned usage on WhatsApp and we will suggest the right plan."]],
    related: ["elevenlabs-creator", "higgsfield", "kling-ai"]
  },
  {
    slug: "higgsfield", logo: "higgsfield.webp", name: "Higgsfield Plus", cat: "video-audio", icon: "fa-solid fa-film",
    ids: ["higgsfield-plus", "higgsfield-pro-610"], official: "https://higgsfield.ai/",
    intro: "Higgsfield is an AI video studio with cinematic camera moves, effects and access to top video models in one place. Choose the Plus plan with 1,200 credits or the Pro plan with 610 credits.",
    bestFor: ["Creators making cinematic reels and ads", "Music video and fashion content", "Agencies testing many AI video models"],
    included: ["1,200 generation credits", "Cinematic camera controls and presets", "Access to multiple AI video and image models", "Creator account", "Warranty for the stated plan period"],
    faqs: [["Higgsfield or Google AI Ultra?", "Higgsfield gives you many models and camera presets in one studio. Ultra is best if you mainly want Veo inside Google's ecosystem."]],
    related: ["kling-ai", "google-ai-ultra", "cinem-ai"]
  },
  {
    slug: "kling-ai", logo: "kling.webp", name: "Kling AI", cat: "video-audio", icon: "fa-solid fa-clapperboard",
    ids: ["kling-std", "kling-std-750"], official: "https://klingai.com/",
    intro: "Kling AI is a popular text-to-video and image-to-video generator known for realistic motion. Standard plans come with 660 or 750 credits.",
    bestFor: ["Short-form video creators", "Product and ad animators", "Anyone animating still images"],
    included: ["660 monthly credits", "Text-to-video and image-to-video", "Higher-quality generations than free", "No watermark on paid generations"],
    faqs: [["Kitni videos ban sakti hain?", "It depends on length and quality settings. 660 credits is enough for regular short clips."]],
    related: ["higgsfield", "google-ai-ultra", "heygen"]
  },
  {
    slug: "cinem-ai", logo: "cinem-ai.webp", name: "Cinem AI Video", cat: "video-audio", icon: "fa-solid fa-video",
    ids: ["cinem-ai-monthly"], official: "https://cinem-ai.com/",
    intro: "Cinem AI is a creator portal for generating AI video content. The monthly plan gives you access through a creator account.",
    bestFor: ["Creators producing AI video every week", "Agencies testing AI video tools"],
    included: ["Monthly creator access", "AI video generation tools", "Setup guide on WhatsApp"],
    faqs: [["How do I get access?", "After payment, we share portal access and a setup guide on WhatsApp."]],
    related: ["higgsfield", "kling-ai", "heygen"]
  },
  {
    slug: "picsart-pro", logo: "picsart.svg", name: "Picsart Pro", cat: "creative", icon: "fa-solid fa-wand-magic-sparkles",
    ids: ["picsart-pro-11m"], official: "https://picsart.com/",
    intro: "Picsart Pro unlocks premium photo and video editing, AI tools and templates on mobile and web.",
    bestFor: ["Mobile editors and influencers", "Small shops editing product photos", "Students and hobbyists"],
    included: ["Premium filters, fonts and stickers", "AI background removal and enhance", "Ad-free editing", "Activated on your own email"],
    faqs: [["Does it work on both mobile and web?", "Yes. Your Pro account works on the Picsart mobile app and on the web."]],
    related: ["canva-pro", "capcut-pro", "adobe-creative-cloud"]
  },
  {
    slug: "youtube-premium", logo: "youtube.svg", name: "YouTube Premium", cat: "entertainment", icon: "fa-brands fa-youtube",
    ids: ["youtube-1m", "youtube-premium-3m", "youtube-12m"], aliases: ["youtube-3m"], official: "https://www.youtube.com/premium",
    intro: "YouTube Premium removes ads, allows background play and downloads, and includes YouTube Music Premium. It is activated on your own Google account.",
    bestFor: ["Anyone tired of YouTube ads", "Students downloading lectures offline", "Music listeners who want YouTube Music"],
    included: ["Ad-free YouTube", "Background play and downloads", "YouTube Music Premium", "Activated on your own email"],
    faqs: [["Will I keep my watch history and subscriptions?", "Yes. Premium is activated on your own account, so nothing changes except the ads disappear."]],
    related: ["amazon-prime-video", "xbox-gift", "zoom-pro"]
  },
  {
    slug: "amazon-prime-video", logo: "primevideo.svg", name: "Amazon Prime Video", cat: "entertainment", icon: "fa-brands fa-amazon",
    ids: ["amazon-prime-6m"], official: "https://www.primevideo.com/",
    intro: "Prime Video gives you movies, series and Amazon Originals. Our 6-month plan comes with a private profile login.",
    bestFor: ["Movie and series fans", "Families on a budget"],
    included: ["6 months access", "Private profile", "HD streaming on phone, TV and laptop"],
    faqs: [["Private profile ka matlab?", "You get your own profile on the account, so your watch list and history are separate."]],
    related: ["youtube-premium", "xbox-gift", "coursera-plus"]
  },
  {
    slug: "xbox-gift", logo: "xbox.svg", name: "Xbox Gift Codes", cat: "entertainment", icon: "fa-brands fa-xbox",
    ids: ["xbox-code", "xbox-random-1m"], official: "https://www.xbox.com/",
    intro: "Digital Xbox codes delivered on WhatsApp, including random vouchers and 1-month codes.",
    bestFor: ["Xbox and PC gamers", "Gift buyers"],
    included: ["Digital code delivery", "Redeem on your own Microsoft account"],
    faqs: [["What do I get with a random voucher?", "Ask on WhatsApp for the current voucher contents before ordering."]],
    related: ["youtube-premium", "amazon-prime-video", "windows-pro-key"]
  },
  {
    slug: "linkedin-premium", logo: "linkedin.svg", name: "LinkedIn Premium", cat: "creative", icon: "fa-brands fa-linkedin",
    ids: ["linkedin-career-3m", "linkedin-sales-nav-2m", "linkedin-career-duo-2m", "linkedin-business-duo-2m", "linkedin-sales-nav-adv-1m", "linkedin-all-plans"], aliases: ["linkedin-career"], official: "https://premium.linkedin.com/",
    intro: "LinkedIn Premium Career helps job seekers stand out, and Sales Navigator helps sales teams find and contact leads. Both are applied as upgrades to your existing LinkedIn profile.",
    bestFor: ["Job seekers and fresh graduates", "Freelancers finding international clients", "B2B sales and lead generation"],
    included: ["InMail credits", "See who viewed your profile", "LinkedIn Learning (Career)", "Advanced lead search (Sales Navigator)", "Upgrade on your own profile"],
    faqs: [["Career or Sales Navigator?", "Career is for job hunting and personal growth. Sales Navigator is built for finding and contacting leads."]],
    related: ["coursera-plus", "grammarly-pro", "super-grok"]
  },
  {
    slug: "udemy", logo: "udemy.svg", name: "Udemy Personal", cat: "entertainment", icon: "fa-solid fa-graduation-cap",
    ids: ["udemy-personal-1m"], official: "https://www.udemy.com/",
    intro: "Udemy Personal Plan opens Udemy's course library for one month on a ready-made account, with a 7-day warranty.",
    bestFor: ["Learners who want many courses for a month", "Freelancers picking up a practical skill", "Anyone who does not want an annual course plan"],
    included: ["Udemy Personal Plan", "1 month on a ready-made account", "7-day warranty", "Setup help on WhatsApp"],
    faqs: [["Do I get every Udemy course?", "Personal Plan includes the courses Udemy puts in that subscription. Individual paid courses outside the plan are not included."]],
    related: ["coursera-plus", "edx", "gemini-pro"]
  },
  {
    slug: "edx", logo: "edx.svg", name: "edX Premium", cat: "entertainment", icon: "fa-solid fa-building-columns",
    ids: ["edx-premium-12m"], official: "https://www.edx.org/",
    intro: "edX Premium is a 12-month course membership on a ready-made account, with a 7-day warranty.",
    bestFor: ["Students taking university-style online courses", "Career switchers", "Anyone who wants a year of edX rather than one course"],
    included: ["edX Premium features", "12 months on a ready-made account", "7-day warranty", "Setup help on WhatsApp"],
    faqs: [["Is a certificate included in every course?", "Certificates follow the rules of the course you take. Ask on WhatsApp if you need a specific program confirmed before you pay."]],
    related: ["coursera-plus", "udemy", "linkedin-premium"]
  },
  {
    slug: "coursera-plus", logo: "coursera.svg", name: "Coursera Plus", cat: "entertainment", icon: "fa-solid fa-graduation-cap",
    ids: ["coursera-premium-12m"], official: "https://www.coursera.org/courseraplus",
    intro: "Coursera Plus unlocks thousands of courses, professional certificates and guided projects from Google, IBM, Meta and top universities.",
    bestFor: ["Students building job-ready skills", "Freelancers earning certificates", "Career switchers"],
    included: ["Access to most Coursera courses", "Professional certificates", "Guided projects", "Private activation for 12 months"],
    faqs: [["Do I get a certificate?", "Yes. Certificates for completed courses included in Coursera Plus are issued on your profile."]],
    related: ["linkedin-premium", "grammarly-pro", "chatgpt-go"]
  },
  {
    slug: "zoom-pro", logo: "zoom.svg", name: "Zoom Pro", cat: "entertainment", icon: "fa-solid fa-video",
    ids: ["zoom-pro-monthly"], official: "https://zoom.us/",
    intro: "Zoom Pro removes the 40-minute limit and adds cloud recording and AI Companion for meetings and online classes.",
    bestFor: ["Teachers and tutors", "Remote teams", "Webinar hosts"],
    included: ["Long meetings without the 40-minute cut-off", "Cloud recording", "Zoom AI Companion", "Monthly access"],
    faqs: [["How many participants?", "Zoom Pro supports up to 100 participants per meeting by default."]],
    related: ["microsoft-office-365", "notion-business", "youtube-premium"]
  },
  {
    slug: "microsoft-office-365", logo: "microsoftoffice.svg", name: "Microsoft 365", cat: "vpn-security", icon: "fa-brands fa-microsoft",
    ids: ["ms-office-1y", "ms365-admin-1y"], official: "https://www.microsoft.com/microsoft-365",
    intro: "Microsoft 365 includes Word, Excel, PowerPoint, Outlook and OneDrive cloud storage, activated on your own email for 12 months.",
    bestFor: ["Offices and accountants", "Students and teachers", "Anyone who needs genuine Office apps"],
    included: ["Word, Excel, PowerPoint and Outlook", "OneDrive cloud storage", "Desktop, web and mobile apps", "Activated on your own email"],
    faqs: [["Does it work on both PC and mobile?", "Yes. Sign in with your account on Windows, Mac, Android or iPhone."]],
    related: ["windows-pro-key", "notion-business", "zoom-pro"]
  },
  {
    slug: "windows-pro-key", logo: "windows.svg", name: "Windows 10/11 Pro Key", cat: "vpn-security", icon: "fa-brands fa-windows",
    ids: ["windows-activation-key"], official: "https://www.microsoft.com/windows",
    intro: "A Windows 10/11 Pro retail key for lifetime activation of your PC, delivered digitally.",
    bestFor: ["New PC builds", "Upgrading Windows Home to Pro", "Removing the Activate Windows watermark"],
    included: ["Windows 10/11 Pro retail key", "Lifetime activation", "Activation steps sent on WhatsApp"],
    faqs: [["Will it upgrade Windows Home to Pro?", "Yes. Enter the key in Settings > System > Activation and Windows upgrades to Pro."]],
    related: ["microsoft-office-365", "nordvpn", "xbox-gift"]
  },
  {
    slug: "nordvpn", logo: "nordvpn.svg", name: "NordVPN", cat: "vpn-security", icon: "fa-solid fa-shield-halved",
    ids: ["nordvpn-monthly"], official: "https://nordvpn.com/",
    intro: "NordVPN encrypts your connection on public Wi-Fi and gives you fast servers in many countries, activated on your own email.",
    bestFor: ["Freelancers working on public Wi-Fi", "Privacy-conscious users", "Travellers"],
    included: ["Fast servers worldwide", "Threat Protection", "Multiple devices", "Activated on your own email"],
    faqs: [["How many devices?", "NordVPN supports several simultaneous devices on one account."]],
    related: ["surfshark-vpn", "hma-vpn", "windows-pro-key"]
  },
  {
    slug: "surfshark-vpn", logo: "surfshark.svg", name: "Surfshark VPN", cat: "vpn-security", icon: "fa-solid fa-water",
    ids: ["surfshark-monthly", "surfshark-2m", "surfshark-2m-coupon"], official: "https://surfshark.com/",
    intro: "Surfshark is a budget VPN that works on unlimited devices. The monthly plan is a shared login. A separate 2-month account includes full warranty.",
    bestFor: ["Budget buyers", "Families with many devices"],
    included: ["Monthly access", "Servers in many countries", "Shared premium account"],
    faqs: [["Is a shared account safe?", "A VPN account only stores your connection settings, not your files. For full privacy, choose NordVPN on your own email."]],
    related: ["nordvpn", "hma-vpn", "windows-pro-key"]
  },
  {
    slug: "hma-vpn", logo: "hma.webp", name: "HMA VPN", cat: "vpn-security", icon: "fa-solid fa-key",
    ids: ["key-hma"], official: "https://www.hidemyass.com/",
    intro: "HMA VPN yearly licence key, delivered digitally for activation in the HMA app.",
    bestFor: ["Users who want a full year of VPN", "Windows and Android users"],
    included: ["Yearly licence key", "Key delivered on WhatsApp", "Activation steps included"],
    faqs: [["Where do I enter the key?", "Open the HMA app, choose 'Already purchased' and enter the licence key."]],
    related: ["nordvpn", "surfshark-vpn", "windows-pro-key"]
  },
  {
    slug: "claude-api-tokens", logo: "claude.svg", name: "Claude API Tokens", cat: "ai-chat", icon: "fa-solid fa-plug",
    ids: ["claude-api-10m", "claude-api-10m-1d", "claude-api-50m-1d", "claude-api-100m-1d", "claude-api-100m-3d", "claude-api-200m-1d", "claude-api-500m-1d", "claude-api-1b-7d", "claude-api-1b-30d", "claude-api-500-credits", "claude-api-50-token-1m", "claude-kiro-100-1m", "claude-kiro-200-1m"],
    official: "https://www.anthropic.com/api",
    extraKeywords: "Claude API tokens Pakistan, buy Claude API credits, Claude API price on request, Claude 1B tokens, Claude Kiro API, Claude API 100 million 1 day",
    intro: "Claude API token packs, credit packs and Kiro packs for developers calling Claude from their own apps. Every pack on this page is price on request, including the 10 million token API key pack. Message us on WhatsApp and we confirm the amount before you pay.",
    bestFor: ["Developers building chatbots and agents", "Teams that need a short high-volume token window", "Anyone buying Claude API credits from Pakistan without a listed price"],
    included: ["10M token API key pack, price on request", "50M, 100M, 200M and 500M packs for 1 day, plus 100M for 3 days", "1 billion credits for 7 days, and 1 billion tokens for 30 days", "$50 token pack for 1 month and a $500 credit pack", "Claude Kiro API $100 and $200 packs for 1 month", "API key delivered on WhatsApp"],
    faqs: [
      ["Why is there no price on Claude packs?", "Every Claude API pack is quoted per order, including the 10 million token API key pack. Tap Contact Support, name the plan, and we reply with the price and the delivery steps. They are not added to the cart and they are never billed as zero."],
      ["What does the 1 billion pack include?", "1 billion Claude API tokens for 30 days, with a 7-day warranty. The selling price is confirmed on WhatsApp."],
      ["Is the $500 credit pack the same as a token pack?", "No. Token packs are sold by token count and duration. The $500 pack is a credit balance. $500 is the credit size, not our selling price."]
    ],
    related: ["claude-codex", "codex-api", "cursor-pro"]
  },
  {
    slug: "claude-codex", logos: ["claude.svg", "openai.svg"], name: "Claude and Codex Credits", cat: "ai-chat", icon: "fa-solid fa-plug",
    ids: ["claude-codex-100-7d"], official: "https://www.anthropic.com/api",
    extraKeywords: "Claude and Codex credits Pakistan, buy Claude Codex API, Claude Codex $100 credits, price on request",
    intro: "One pack that covers both Claude and Codex credits, sized at $100, for 7 days, with full warranty. $100 is the credit size, not the price you pay. Contact Support on WhatsApp for the amount.",
    bestFor: ["Developers who call both Claude and Codex", "Teams that want one 7-day credit window", "Anyone comparing a combined pack with separate Claude or Codex plans"],
    included: ["Claude and Codex credits in one pack", "$100 credit size", "7 days access", "Full warranty", "API keys delivered on WhatsApp"],
    faqs: [["Is this the same as buying Claude and Codex separately?", "No. This is one combined $100 credit pack for 7 days. Separate Claude and Codex packs are on their own pages."]],
    related: ["claude-api-tokens", "codex-api", "cursor-pro"]
  },
  {
    slug: "render", logo: "render.svg", name: "Render Credits", cat: "ai-coding", icon: "fa-solid fa-server",
    ids: ["render-50-credits"], official: "https://render.com/",
    intro: "Render credit coupons for hosting apps and sites. The $50 coupon is a credit size. You pay the PKR price on the plan, and we send the coupon on WhatsApp.",
    bestFor: ["Developers hosting a side project", "Freelancers who need cloud credit", "Anyone who wants a coupon instead of a card charge"],
    included: ["$50 Render credit coupon", "Coupon delivered on WhatsApp", "Setup help on WhatsApp"],
    faqs: [["Is $50 the price I pay?", "No. $50 is the credit on the coupon. The price you pay is the PKR amount on the plan."]],
    proof: {
      image: "review-render-50-coupon.webp",
      alt: "Render $50 Credits Coupon delivered, international client",
      label: "Render $50 Credits Coupon delivered, international client",
      quote: "need the account for my work right now. It's extremely urgent. Please hurry up, bro."
    },
    related: ["cursor-pro", "replit-core", "n8n-starter"]
  },
  {
    slug: "codex-api", logo: "openai.svg", name: "Codex API", cat: "ai-coding", icon: "fa-solid fa-code",
    ids: ["codex-api-50m-1d", "codex-api-100m-1d", "codex-api-200m-1d", "codex-api-500m-1d", "codex-api-1b-14d", "codex-astra6-50-1m", "codex-astra6-100-1m", "codex-astra6-200-1m", "codex-astra6-500-1m"],
    official: "https://openai.com/codex",
    extraKeywords: "Codex API Pakistan, buy Codex API credits, Codex API price on request, Codex Astra6, Codex 1 billion credits",
    intro: "Codex API credit packs and Astra6 token packs for developers calling OpenAI Codex from their own tools. Every pack on this page is price on request, with full warranty. Contact Support on WhatsApp and we confirm the amount before you pay.",
    bestFor: ["Developers calling Codex from their own tools", "Teams that need a 1-day credit burst or a 1-month Astra6 pack", "Anyone comparing Codex with Cursor"],
    included: ["50M, 100M, 200M and 500M credits for 1 day", "1 billion credits for 14 days", "Astra6 token packs sized at $50, $100, $200 and $500 for 1 month", "Full warranty on every pack", "API key delivered on WhatsApp"],
    faqs: [
      ["Why is there no price?", "Each Codex pack is quoted per order. Tap Contact Support, name the plan, and we reply with the price. Nothing is added to the cart at zero."],
      ["Is $50 the price of Astra6?", "No. $50, $100, $200 and $500 are the token sizes. The amount you pay is confirmed on WhatsApp."]
    ],
    related: ["claude-codex", "claude-api-tokens", "cursor-pro"]
  },
  {
    slug: "muse-ai", logo: "muse.svg", name: "Muse AI Tokens", cat: "ai-chat", icon: "fa-solid fa-feather",
    ids: ["muse-ai-1b", "muse-ai-31b", "muse-ai-refill", "muse-ai-all-plans"],
    intro: "Muse AI token packs in two sizes: 1 billion tokens for Rs 300 and 31 billion tokens for Rs 2,000, paid once in PKR. Token refilling is also available at Rs 500 per billion tokens, added to your existing key. Message us on WhatsApp for delivery and setup details.",
    bestFor: ["Users who need a Muse AI token pack", "Anyone who wants to pay in PKR without a credit card", "Users who want to refill an existing Muse AI key instead of buying a new pack"],
    included: ["1B token pack - Rs 300", "31B token pack - Rs 2,000", "Token refill - Rs 500 per billion tokens, added to your existing key", "Setup help on WhatsApp"],
    faqs: [["How much do Muse AI token packs cost?", "1 billion tokens cost Rs 300 and 31 billion tokens cost Rs 2,000, paid once in PKR. Refilling an existing key costs Rs 500 per billion tokens."], ["Which pack should I choose?", "Choose 1B tokens for lighter use or 31B tokens for heavy use. Ask on WhatsApp if you are unsure."], ["Can I refill my Muse AI tokens instead of buying a new pack?", "Yes. Refilling is Rs 500 per billion (1B) tokens and is added to your existing Muse AI key. Message us on WhatsApp with the number of billion tokens you want added."]],
    related: ["claude-api-tokens", "chatgpt-go", "super-grok"]
  },
  {
    "slug": "envato",
    "logo": "envato.webp",
    "name": "Envato",
    "cat": "creative",
    "icon": "fa-solid fa-leaf",
    "ids": [
      "envato-core-1m",
      "envato-core-12m"
    ],
    "official": "https://elements.envato.com/",
    "intro": "Envato's subscription gives unlimited downloads of stock video, music, graphics, templates, fonts and more from one library. Choose a monthly or yearly Core plan.",
    "bestFor": [
      "Video editors needing templates and stock footage",
      "Designers needing fonts, mockups and graphics",
      "Agencies producing content every day"
    ],
    "included": [
      "Unlimited downloads from the Envato library",
      "Video templates, music, graphics and fonts",
      "Commercial licence for downloaded items",
      "Monthly or 12-month plans"
    ],
    "faqs": [
      [
        "Can I use downloads in client projects?",
        "Envato's licence covers commercial projects. Each item is licensed when you download it, so register the project name at download time."
      ]
    ],
    "related": [
      "storyblocks",
      "artlist",
      "canva-pro"
    ]
  },
  {
    "slug": "stealthgpt",
    "logo": "stealthgpt.webp",
    "name": "StealthGPT Pro",
    "cat": "creative",
    "icon": "fa-solid fa-user-secret",
    "ids": [
      "stealthgpt-pro"
    ],
    "official": "https://www.stealthgpt.ai/",
    "intro": "StealthGPT is an AI writer and humanizer that rewrites AI-generated text so it reads naturally. The Pro plan raises the word limits.",
    "bestFor": [
      "Students editing drafts",
      "Content writers and bloggers",
      "Freelancers polishing AI-assisted copy"
    ],
    "included": [
      "StealthGPT Pro plan features",
      "AI humanizer and rewriter",
      "AI essay and content writer",
      "Setup help on WhatsApp"
    ],
    "faqs": [
      [
        "Is StealthGPT the same as ChatGPT?",
        "No. StealthGPT focuses on rewriting and humanizing text, while ChatGPT is a general assistant."
      ]
    ],
    "related": [
      "quillbot",
      "grammarly-pro",
      "chatgpt-go"
    ]
  },
  {
    "slug": "storyblocks",
    "logo": "storyblocks.webp",
    "name": "Storyblocks Unlimited",
    "cat": "creative",
    "icon": "fa-solid fa-photo-film",
    "ids": [
      "storyblocks-unlimited-1m"
    ],
    "official": "https://www.storyblocks.com/",
    "intro": "Storyblocks is a subscription stock library with royalty-free video, audio and images. The Unlimited plan allows unlimited downloads.",
    "bestFor": [
      "YouTube and faceless channel creators",
      "Video editors needing B-roll",
      "Marketers making ads"
    ],
    "included": [
      "Unlimited downloads",
      "Stock video, music, sound effects and images",
      "Royalty-free licence",
      "1-month plan"
    ],
    "faqs": [
      [
        "Storyblocks or Envato?",
        "Storyblocks focuses on stock video and audio. Envato also covers templates, fonts and graphics."
      ]
    ],
    "related": [
      "envato",
      "artlist",
      "capcut-pro"
    ]
  },
  {
    "slug": "academi-cx",
    "logo": "academi.webp",
    "name": "Academi.cx Pro",
    "cat": "creative",
    "icon": "fa-solid fa-graduation-cap",
    "ids": [
      "academi-cx-pro-1m"
    ],
    "official": "https://academi.cx/",
    "intro": "Academi.cx offers AI tools for academic research and writing. The Pro plan unlocks its full feature set for a month.",
    "bestFor": [
      "University students",
      "Researchers and thesis writers",
      "Teachers preparing material"
    ],
    "included": [
      "Academi.cx Pro plan features",
      "AI research and writing tools",
      "1-month plan",
      "Setup help on WhatsApp"
    ],
    "faqs": [
      [
        "Is this activated on my own account?",
        "Delivery details are confirmed on WhatsApp after ordering."
      ]
    ],
    "related": [
      "quillbot",
      "grammarly-pro",
      "coursera-plus"
    ]
  },
  {
    "slug": "genspark",
    "logo": "genspark.webp",
    "name": "Genspark Plus",
    "cat": "ai-chat",
    "icon": "fa-solid fa-wand-sparkles",
    "ids": [
      "genspark-plus-1m"
    ],
    "official": "https://www.genspark.ai/",
    "intro": "Genspark is an AI agent workspace that researches, builds slides, writes documents and completes multi-step tasks. Plus raises the credits and unlocks more agents.",
    "bestFor": [
      "Researchers and analysts",
      "Founders and consultants making decks",
      "Power users of AI agents"
    ],
    "included": [
      "Genspark Plus plan features",
      "AI Super Agent and specialist agents",
      "AI slides, docs and research",
      "1-month plan"
    ],
    "faqs": [
      [
        "Genspark or Manus?",
        "Both are AI agents. Genspark is strong at slides and research outputs; Manus is a general autonomous agent."
      ]
    ],
    "related": [
      "manus-ai",
      "chatgpt-go",
      "gamma-pro"
    ]
  },
  {
    "slug": "ideogram",
    "logo": "ideogram.webp",
    "name": "Ideogram Plus",
    "cat": "creative",
    "icon": "fa-solid fa-image",
    "ids": [
      "ideogram-plus"
    ],
    "official": "https://ideogram.ai/",
    "intro": "Ideogram is an AI image generator known for accurate text inside images, which makes it popular for posters, logos and thumbnails.",
    "bestFor": [
      "Designers making posters and logos",
      "YouTubers creating thumbnails",
      "Marketers creating social posts"
    ],
    "included": [
      "Ideogram Plus plan features",
      "Accurate text rendering in images",
      "Private generations",
      "Setup help on WhatsApp"
    ],
    "faqs": [
      [
        "Is Ideogram good for logos?",
        "Yes. Its strength is readable text inside images, which suits logos and posters."
      ]
    ],
    "related": [
      "canva-pro",
      "higgsfield",
      "artlist"
    ]
  },
  {
    "slug": "artlist",
    "logo": "artlist.webp",
    "name": "Artlist Pro",
    "cat": "creative",
    "icon": "fa-solid fa-music",
    "ids": [
      "artlist-pro"
    ],
    "official": "https://artlist.io/",
    "intro": "Artlist is a library of royalty-free music, sound effects and stock footage for video creators.",
    "bestFor": [
      "YouTubers needing copyright-safe music",
      "Video editors and filmmakers",
      "Brands making ads"
    ],
    "included": [
      "Artlist Pro plan features",
      "Royalty-free music and sound effects",
      "Stock footage",
      "Setup help on WhatsApp"
    ],
    "faqs": [
      [
        "Will I get copyright claims on YouTube?",
        "Artlist music is licensed for YouTube. Clear any claim with your Artlist licence if one appears."
      ]
    ],
    "related": [
      "storyblocks",
      "envato",
      "capcut-pro"
    ]
  },
  {
    "slug": "quillbot",
    "logo": "quillbot.webp",
    "name": "QuillBot Premium",
    "cat": "creative",
    "icon": "fa-solid fa-feather-pointed",
    "ids": [
      "quillbot-premium-1m"
    ],
    "official": "https://quillbot.com/",
    "intro": "QuillBot is an AI writing tool for paraphrasing, grammar checking, summarizing and plagiarism checking. Premium removes word limits and unlocks all modes.",
    "bestFor": [
      "Students writing assignments",
      "Non-native English writers",
      "Bloggers and content writers"
    ],
    "included": [
      "Unlimited paraphrasing and all modes",
      "Grammar checker and summarizer",
      "Plagiarism checker",
      "1-month plan"
    ],
    "faqs": [
      [
        "QuillBot or Grammarly?",
        "QuillBot is best at paraphrasing and summarizing. Grammarly is best at grammar, tone and clarity checks."
      ]
    ],
    "related": [
      "grammarly-pro",
      "stealthgpt",
      "academi-cx"
    ]
  },
  {
    "slug": "wink",
    "logo": "wink.webp",
    "name": "Wink Standard",
    "cat": "video-audio",
    "icon": "fa-solid fa-wand-magic",
    "ids": [
      "wink-standard-1m"
    ],
    "official": "https://www.wink.ai/",
    "intro": "Wink is an AI video and photo editor known for its video quality enhancer, retouching and beauty tools.",
    "bestFor": [
      "Reels and TikTok creators",
      "Anyone improving low-quality videos",
      "Portrait and selfie editing"
    ],
    "included": [
      "Wink Standard plan features",
      "AI video quality enhancement",
      "Retouching and editing tools",
      "1-month plan"
    ],
    "faqs": [
      [
        "Does Wink work on phone and PC?",
        "Wink is mainly a mobile app. Check device support on WhatsApp before ordering."
      ]
    ],
    "related": [
      "capcut-pro",
      "dreamface",
      "picsart-pro"
    ]
  },
  {
    "slug": "dreamface",
    "logo": "dreamface.webp",
    "name": "DreamFace",
    "cat": "video-audio",
    "icon": "fa-solid fa-face-smile",
    "ids": [
      "dreamface-1m",
      "dreamface-12m"
    ],
    "official": "https://dreamfaceapp.com/",
    "intro": "DreamFace creates AI avatars, talking photos and lip-sync videos from your images. Choose a monthly or yearly plan.",
    "bestFor": [
      "Creators making talking-photo content",
      "Faceless channels",
      "Fun and meme content"
    ],
    "included": [
      "DreamFace premium features",
      "AI talking photos and avatars",
      "Lip-sync videos",
      "Monthly or 12-month plans"
    ],
    "faqs": [
      [
        "DreamFace or HeyGen?",
        "DreamFace is a simple, low-cost app for talking photos. HeyGen is a professional avatar video platform."
      ]
    ],
    "related": [
      "heygen",
      "wink",
      "kalakar"
    ]
  },
  {
    "slug": "kalakar",
    "logo": "kalakar.webp",
    "name": "Kalakar",
    "cat": "video-audio",
    "icon": "fa-solid fa-film",
    "ids": [
      "kalakar-editor",
      "kalakar-creator"
    ],
    "official": "https://kalakar.io/",
    "intro": "Kalakar.io offers AI tools for creating and editing videos. Choose the Editor or the higher Creator plan.",
    "bestFor": [
      "Video creators",
      "Social media managers",
      "Small businesses making video content"
    ],
    "included": [
      "Kalakar Editor or Creator plan features",
      "AI video tools",
      "Setup help on WhatsApp"
    ],
    "faqs": [
      [
        "Which plan should I pick?",
        "Editor is the lower plan. Creator has higher limits. Ask on WhatsApp if unsure."
      ]
    ],
    "related": [
      "capcut-pro",
      "dreamface",
      "wink"
    ]
  },
  {
    slug: "adobe-express", logo: "adobecreativecloud.svg", name: "Adobe Express", cat: "creative", icon: "fa-solid fa-bolt",
    ids: ["adobe-express-12m"], official: "https://www.adobe.com/express/",
    intro: "Adobe Express is the quick design app for social posts, flyers and short videos. The 12-month plan is a ready-made account, separate from the full Creative Cloud bundle.",
    bestFor: ["Social media managers who need posts fast", "Small shops making flyers", "Anyone who does not need Photoshop every day"],
    included: ["Adobe Express for 12 months", "Templates for posts and video", "Ready-made account", "Setup help on WhatsApp"],
    faqs: [["Is this Photoshop and Premiere?", "No. Those apps are in the Creative Cloud bundle. Express is the lighter design app."]],
    related: ["adobe-creative-cloud", "canva-pro", "capcut-pro"]
  },
  {
    slug: "granola", logo: "granola.svg", name: "Granola Business", cat: "ai-chat", icon: "fa-solid fa-note-sticky",
    ids: ["granola-business"], official: "https://www.granola.ai/",
    intro: "Granola writes notes from your meetings. This is the Business plan on a ready-made account. The supplier listing does not split it into a separate duration.",
    bestFor: ["Founders who sit in a lot of calls", "Agencies that need meeting notes", "Teams that do not want to type minutes"],
    included: ["Granola Business", "Meeting notes", "Ready-made account", "Setup help on WhatsApp"],
    faqs: [["How long does the plan run?", "The supplier lists Business as one plan. Ask on WhatsApp if you need the exact end date confirmed before you pay."]],
    related: ["notion-business", "chatgpt-go", "wispr-flow"]
  },
  {
    slug: "framer", logo: "framer.svg", name: "Framer Pro", cat: "creative", icon: "fa-solid fa-pen-ruler",
    ids: ["framer-pro-12m"], official: "https://www.framer.com/",
    intro: "Framer Pro lets you design a site on the canvas and publish it. The plan is 12 months on a ready-made account.",
    bestFor: ["Designers shipping a marketing site", "Founders who want a published page without a developer", "Freelancers building client landing pages"],
    included: ["Framer Pro for 12 months", "Design and publish tools", "Ready-made account", "Setup help on WhatsApp"],
    faqs: [["Framer or Lovable?", "Framer is a design canvas you publish. Lovable builds an app from a written prompt."]],
    related: ["lovable-pro", "canva-pro", "adobe-express"]
  },
  {
    slug: "linear", logo: "linear.svg", name: "Linear Business", cat: "ai-coding", icon: "fa-solid fa-list-check",
    ids: ["linear-business-12m"], official: "https://linear.app/",
    intro: "Linear Business is the issue tracker for software teams. The plan is 12 months on a ready-made account.",
    bestFor: ["Engineering teams tracking issues", "Startups running a roadmap", "Agencies managing client bugs"],
    included: ["Linear Business for 12 months", "Issues, projects and cycles", "Ready-made account", "Setup help on WhatsApp"],
    faqs: [["Is this a seat on my existing workspace?", "It is a ready-made account. Ask on WhatsApp before you pay if you need it joined to a workspace you already use."]],
    related: ["notion-business", "cursor-pro", "n8n-starter"]
  },
  {
    slug: "bolt-new", logo: "bolt.svg", name: "Bolt.new Pro", cat: "ai-coding", icon: "fa-solid fa-bolt",
    ids: ["bolt-new-pro-12m"], official: "https://bolt.new/",
    intro: "Bolt.new Pro builds a web app from a prompt in the browser. The plan is 12 months on a ready-made account.",
    bestFor: ["Founders prototyping an app", "Freelancers who want a first version the same day", "People comparing Bolt with Lovable"],
    included: ["Bolt.new Pro for 12 months", "Prompt-to-app building", "Ready-made account", "Setup help on WhatsApp"],
    faqs: [["Bolt or Cursor?", "Bolt runs in the browser and starts from a prompt. Cursor is a desktop editor for a codebase you already have."]],
    related: ["lovable-pro", "cursor-pro", "replit-core"]
  },
  {
    slug: "resend", logo: "resend.svg", name: "Resend Pro", cat: "ai-coding", icon: "fa-solid fa-envelope",
    ids: ["resend-pro-12m"], official: "https://resend.com/",
    intro: "Resend Pro sends transactional email from an app: sign-up mail, receipts and alerts. The plan is 12 months on a ready-made account.",
    bestFor: ["Developers sending app email", "Startups that need a sending domain", "Agencies wiring email into a client product"],
    included: ["Resend Pro for 12 months", "Transactional email tools", "Ready-made account", "Setup help on WhatsApp"],
    faqs: [["Does this include my own domain?", "Domain setup depends on the account we deliver. Ask on WhatsApp if you need a specific domain connected before you pay."]],
    related: ["n8n-starter", "cursor-pro", "bolt-new"]
  },
  {
    slug: "arize", logo: "arize.svg", name: "Arize Pro", cat: "ai-coding", icon: "fa-solid fa-chart-line",
    ids: ["arize-pro-12m"], official: "https://arize.com/",
    intro: "Arize Pro is for tracing and monitoring AI applications. The plan is 12 months on a ready-made account.",
    bestFor: ["Teams running models in production", "Developers debugging agent traces", "Anyone who needs AI monitoring for a year"],
    included: ["Arize Pro for 12 months", "Tracing and monitoring", "Ready-made account", "Setup help on WhatsApp"],
    faqs: [["Is this an API key or a login?", "It is a ready-made account. We send the setup steps on WhatsApp after you order."]],
    related: ["claude-api-tokens", "codex-api", "cursor-pro"]
  },
  {
    slug: "pangram", logo: "pangram.svg", name: "Pangram Pro", cat: "creative", icon: "fa-solid fa-spell-check",
    ids: ["pangram-pro-12m"], official: "https://www.pangram.com/",
    intro: "Pangram Pro checks whether a piece of writing was produced by AI. The plan is 12 months on a ready-made account.",
    bestFor: ["Editors reviewing submissions", "Teachers checking assignments", "Teams that need an AI-writing check"],
    included: ["Pangram Pro for 12 months", "AI writing checks", "Ready-made account", "Setup help on WhatsApp"],
    faqs: [["Does a Pangram result prove who wrote the text?", "It is a check, not a verdict. Use it as one signal and read the text yourself."]],
    related: ["grammarly-pro", "quillbot", "chatgpt-go"]
  }
];
