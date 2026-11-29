/* ==========================================================================
   MALIK DATA CENTRE — Content for comparisons, policies and service pages.
   Edit text here, then run:  node build-pages.js
   ========================================================================== */

// Change this date whenever you edit refund / delivery / FAQ / about / contact text
exports.policiesUpdated = "2026-10-25";

// Change when the Design Studio (/design/) gets a notable update
exports.designUpdated = "2026-10-26";

// Hand-written blog articles that already exist as HTML in /blog/ (listed on the blog index)
exports.legacyPosts = [
  { file: "chatgpt-vs-super-grok-pakistan-guide.html", title: "ChatGPT vs Super Grok vs Gemini: Which AI Subscription Should You Buy in 2026?", description: "A side-by-side comparison of price, features, and warranty to help you pick the right AI chatbot subscription for your budget and use case.", category: "AI Chat Tools", icon: "fa-solid fa-comments", date: "2026-09-21", readMin: 7 },
  { file: "canva-pro-vs-adobe-creative-cloud.html", title: "Canva Pro vs Adobe Creative Cloud: Which Design Tool Is Right for You in 2026?", description: "From quick social media graphics to professional photo editing — how to choose between Canva Pro and the full Adobe Creative Cloud suite.", category: "Design & Creative", icon: "fa-solid fa-palette", date: "2026-09-21", readMin: 6 },
  { file: "is-it-safe-to-buy-cheap-ai-subscriptions-pakistan.html", title: "Is It Safe to Buy Cheap AI Tool Subscriptions? A Complete Buyer's Guide", description: "How shared and private AI subscriptions actually work, what makes a reseller trustworthy, and the red flags to avoid before you pay.", category: "Buying Guide", icon: "fa-solid fa-shield-halved", date: "2026-09-21", readMin: 8 },
  { file: "capcut-pro-review.html", title: "CapCut Pro Review 2026: Features, Pricing & Is It Worth It?", description: "An honest look at CapCut Pro's editing tools, export quality, and pricing plans — and who should (and shouldn't) upgrade from the free version.", category: "AI Video & Audio", icon: "fa-solid fa-video", date: "2026-09-21", readMin: 6 },
  { file: "gemini-plus-price-in-pakistan.html", title: "Gemini Plus Price in Pakistan: 6 and 12 Month Activation Links", description: "Gemini Plus price in Pakistan is Rs 600 for 12 months or Rs 650 for 6 months, as an activation link. Not Gemini Pro on your Gmail — here is the difference.", category: "Buying Guide", icon: "fa-solid fa-star-of-life", date: "2026-11-20", readMin: 7 },
  { file: "claude-pro-price-in-pakistan.html", title: "Claude Pro Price in Pakistan: What It Costs and How to Pay", description: "Claude Pro price in Pakistan is $20 a month on the web, Rs 4,900 a month on the App Store. Malik sells Claude API tokens on request — Pro vs API explained.", category: "Buying Guide", icon: "fa-solid fa-robot", date: "2026-11-20", readMin: 8 },
  { file: "chatgpt-plus-vs-chatgpt-go-pakistan.html", title: "ChatGPT Plus vs ChatGPT Go: Which Should You Buy in Pakistan?", description: "ChatGPT Plus vs ChatGPT Go in Pakistan: Plus is Rs 2,800 for 1 month here with a 25-day warranty (officially $20/month); Go is Rs 2,200 for 6 months. Compare limits, access and price, then pick.", category: "Comparison", icon: "fa-solid fa-scale-balanced", date: "2026-11-20", readMin: 8 },
  { file: "vidiq-price-in-pakistan.html", title: "vidIQ Price in Pakistan: Max Plans for YouTube Growth", description: "vidIQ price in Pakistan: vidIQ Max is Rs 1,500 for 1 month, vidIQ Boost is Rs 700 for 1 month. Delivered on WhatsApp, pay in PKR or USDT.", category: "Buying Guide", icon: "fa-solid fa-chart-line", date: "2026-11-20", readMin: 7 },
  { file: "how-to-buy-chatgpt-plus-in-pakistan.html", title: "How to Buy ChatGPT Plus in Pakistan: Step-by-Step Without a Card", description: "How to buy ChatGPT Plus in Pakistan without a card: pay in PKR with EasyPaisa, JazzCash, NayaPay, UPaisa or bank transfer, or USDT from abroad.", category: "Buying Guide", icon: "fa-solid fa-credit-card", date: "2026-11-20", readMin: 8 },
  {"file":"arize-price-in-pakistan.html","title":"Arize Price in Pakistan: AI Observability for Builders","description":"Arize price in Pakistan is Rs 6,650 for 12 months of Arize Pro. Trace, monitor and debug your AI apps — order on WhatsApp.","category":"Buying Guide","icon":"fa-solid fa-microscope","date":"2026-11-22","readMin":7},
  {"file":"best-ai-tools-for-accountants-in-pakistan.html","title":"Best AI Tools for Accountants in Pakistan","description":"Best AI tools for accountants in Pakistan: ChatGPT Go Rs 2,200/6mo, Notion from Rs 1,250, Gamma Pro from Rs 2,400, Grammarly Pro Rs 1,400/mo, Microsoft 365 from Rs 9,150 — real PKR prices.","category":"Use Case","icon":"fa-solid fa-calculator","date":"2026-11-27","readMin":8},
  {"file":"best-ai-tools-for-architects-in-pakistan.html","title":"Best AI Tools for Architects in Pakistan","description":"Best AI tools for architects in Pakistan: Canva Pro Rs 400/yr, Adobe Creative Cloud from Rs 3,900, Framer Pro Rs 6,650/12mo, Ideogram Plus Rs 2,400, Gamma Pro from Rs 2,400.","category":"Use Case","icon":"fa-solid fa-drafting-compass","date":"2026-11-28","readMin":9},
  {"file":"best-ai-tools-for-content-writers-in-pakistan.html","title":"Best AI Tools for Content Writers in Pakistan","description":"Best AI tools for content writers in Pakistan: ChatGPT Go Rs 2,200/6mo, Grammarly Pro Rs 1,400/mo, QuillBot Rs 1,800/mo, Gemini Pro Rs 1,500/yr and Claude API — real PKR prices.","category":"Use Case","icon":"fa-solid fa-feather-pointed","date":"2026-11-24","readMin":6},
  {"file":"best-ai-tools-for-doctors-in-pakistan.html","title":"Best AI Tools for Doctors in Pakistan","description":"Best AI tools for doctors in Pakistan: ChatGPT Go Rs 2,200/6mo, Gemini Pro Rs 1,500/yr, Gamma Pro from Rs 2,400, Canva Pro Rs 400/yr — real PKR prices.","category":"Use Case","icon":"fa-solid fa-stethoscope","date":"2026-11-23","readMin":9},
  {"file":"best-ai-tools-for-ecommerce-sellers-in-pakistan.html","title":"Best AI Tools for E-commerce Sellers in Pakistan","description":"Best AI tools for e-commerce sellers in Pakistan: Canva Pro Rs 400/yr, ChatGPT Go Rs 2,200/6mo, CapCut Pro from Rs 650, Kling from Rs 1,300.","category":"Use Case","icon":"fa-solid fa-hashtag","date":"2026-11-26","readMin":7},
  {"file":"best-ai-tools-for-hr-teams-in-pakistan.html","title":"Best AI Tools for HR Teams in Pakistan","description":"Best AI tools for HR teams in Pakistan: LinkedIn Premium from Rs 1,800, ChatGPT Go Rs 2,200/6mo, Notion Business from Rs 1,250, Grammarly Pro Rs 1,400/mo, Gamma Pro from Rs 2,400.","category":"Use Case","icon":"fa-solid fa-users","date":"2026-11-28","readMin":9},
  {"file":"best-ai-tools-for-lawyers-in-pakistan.html","title":"Best AI Tools for Lawyers in Pakistan","description":"Best AI tools for lawyers in Pakistan: ChatGPT Go Rs 2,200/6mo, Claude API, Gamma Pro from Rs 2,400, Notion from Rs 1,250, Grammarly Pro Rs 1,400/mo.","category":"Use Case","icon":"fa-solid fa-scale-balanced","date":"2026-11-27","readMin":8},
  {"file":"best-ai-tools-for-marketers-in-pakistan.html","title":"Best AI Tools for Marketers in Pakistan","description":"Best AI tools for marketers in Pakistan: ChatGPT Go Rs 2,200/6mo, Canva Pro Rs 400/yr, CapCut Pro from Rs 650, Gamma Pro from Rs 2,400, vidIQ Max from Rs 700, Grammarly Pro Rs 1,400/mo.","category":"Use Case","icon":"fa-solid fa-bullhorn","date":"2026-11-28","readMin":9},
  {"file":"best-ai-tools-for-podcasters-in-pakistan.html","title":"Best AI Tools for Podcasters in Pakistan","description":"Best AI tools for podcasters in Pakistan: ElevenLabs Creator from Rs 2,300, Wispr Flow Pro Rs 7,500/yr, CapCut Pro from Rs 650, YouTube Premium from Rs 500, Gamma Pro from Rs 2,400.","category":"Use Case","icon":"fa-solid fa-podcast","date":"2026-11-28","readMin":9},
  {"file":"best-ai-tools-for-real-estate-agents-in-pakistan.html","title":"Best AI Tools for Real Estate Agents in Pakistan","description":"Best AI tools for real estate agents in Pakistan: Canva Pro Rs 400/yr, ChatGPT Go Rs 2,200/6mo, CapCut Pro from Rs 650, Gamma Pro from Rs 2,400 — real PKR prices.","category":"Use Case","icon":"fa-solid fa-building","date":"2026-11-23","readMin":9},
  {"file":"best-ai-tools-for-researchers-in-pakistan.html","title":"Best AI Tools for Researchers in Pakistan","description":"Best AI tools for researchers in Pakistan: Academi.cx Pro Rs 3,200/mo, Claude API (price on request), ChatGPT Go Rs 2,200/6mo, Notion Business from Rs 1,250, Grammarly Pro Rs 1,400/mo.","category":"Use Case","icon":"fa-solid fa-microscope","date":"2026-11-28","readMin":9},
  {"file":"best-ai-tools-for-sales-teams-in-pakistan.html","title":"Best AI Tools for Sales Teams in Pakistan","description":"Best AI tools for sales teams in Pakistan: LinkedIn Premium from Rs 1,800, ChatGPT Go Rs 2,200/6mo, Gamma Pro from Rs 2,400, Notion Business from Rs 1,250, vidIQ Max from Rs 700.","category":"Use Case","icon":"fa-solid fa-handshake","date":"2026-11-28","readMin":9},
  {"file":"best-ai-tools-for-social-media-managers-in-pakistan.html","title":"Best AI Tools for Social Media Managers in Pakistan","description":"Best AI tools for social media managers in Pakistan: Canva Pro Rs 400/yr, CapCut Pro from Rs 650, ChatGPT Go Rs 2,200/6mo, Gamma Pro from Rs 2,400, vidIQ from Rs 700 — real PKR prices.","category":"Use Case","icon":"fa-solid fa-hashtag","date":"2026-11-24","readMin":6},
  {"file":"best-ai-tools-for-teachers-in-pakistan.html","title":"Best AI Tools for Teachers in Pakistan","description":"Best AI tools for teachers in Pakistan: Canva Pro Rs 400/yr, Gemini Pro Rs 1,500/yr, ChatGPT Go Rs 2,200/6mo, Gamma Pro from Rs 2,400.","category":"Teacher Guide","icon":"fa-solid fa-chalkboard-teacher","date":"2026-11-21","readMin":8},
  {"file":"best-ai-tools-for-video-editors-in-pakistan.html","title":"Best AI Tools for Video Editors in Pakistan","description":"Best AI tools for video editors in Pakistan: CapCut Pro from Rs 650, Artlist Rs 3,500, Envato from Rs 2,000, Kling from Rs 1,300, HeyGen from Rs 5,800 — real PKR prices.","category":"Use Case","icon":"fa-solid fa-clapperboard","date":"2026-11-23","readMin":9},
  {"file":"bolt-new-pro-price-in-pakistan.html","title":"Bolt.new Pro Price in Pakistan: Build Apps in the Browser","description":"Bolt.new Pro price in Pakistan is Rs 10,850 for 12 months on a ready-made account. What Pro unlocks, who it suits, and how to order on WhatsApp.","category":"Buying Guide","icon":"fa-solid fa-bolt","date":"2026-11-28","readMin":8},
  {"file":"canva-pro-vs-adobe-express-pakistan.html","title":"Canva Pro vs Adobe Express in Pakistan: Which Design Tool to Buy?","description":"Canva Pro vs Adobe Express in Pakistan: Canva Pro Rs 400/yr on your email vs Adobe Express Rs 650/12mo. Compare templates, AI tools and value, then pick.","category":"Comparison","icon":"fa-solid fa-scale-balanced","date":"2026-11-26","readMin":7},
  {"file":"chatgpt-business-price-in-pakistan.html","title":"ChatGPT Business Price in Pakistan: Team Plans Explained","description":"ChatGPT Business price in Pakistan: Rs 4,000 for a 1-month ready-made account or Rs 5,150 for a dedicated slot. Team plans explained, and how to order.","category":"Buying Guide","icon":"fa-solid fa-briefcase","date":"2026-11-21","readMin":8},
  {"file":"chatgpt-go-vs-gemini-plus-pakistan.html","title":"ChatGPT Go vs Gemini Plus for Students in Pakistan","description":"ChatGPT Go vs Gemini Plus for students in Pakistan: Go Rs 2,200/6 months vs Gemini Plus Rs 600/12 months. Compare study features, limits and value.","category":"Comparison","icon":"fa-solid fa-scale-balanced","date":"2026-11-24","readMin":6},
  {"file":"claude-api-vs-codex-api-pakistan.html","title":"Claude API vs Codex API in Pakistan: Which Credits to Buy","description":"Claude API vs Codex API in Pakistan: both are price on request. Compare packs, durations and use cases — Claude for reasoning and writing, Codex for code — then get your quote.","category":"Comparison","icon":"fa-solid fa-scale-balanced","date":"2026-11-24","readMin":6},
  {"file":"claude-pro-vs-chatgpt-plus-pakistan.html","title":"Claude Pro vs ChatGPT Plus in Pakistan: Which to Pay For?","description":"Claude Pro vs ChatGPT Plus in Pakistan: both cost $20/month officially (Rs 4,900 App Store). Compare writing, coding and limits, then pick the right one.","category":"Comparison","icon":"fa-solid fa-scale-balanced","date":"2026-11-24","readMin":7},
  {"file":"cursor-pro-vs-bolt-new-pakistan.html","title":"Cursor Pro vs Bolt.new in Pakistan: Which Builds Your App Faster?","description":"Cursor Pro vs Bolt.new in Pakistan: Cursor Pro from Rs 4,200/mo for AI coding vs Bolt.new Pro Rs 10,850/12mo for browser builds. Compare speed, control and price, then pick.","category":"Comparison","icon":"fa-solid fa-scale-balanced","date":"2026-11-28","readMin":8},
  {"file":"cursor-pro-vs-lovable-pro-pakistan.html","title":"Cursor Pro vs Lovable Pro in Pakistan: Which Builds Your App?","description":"Cursor Pro vs Lovable Pro in Pakistan: Cursor Pro from Rs 4,200/mo for AI coding vs Lovable Pro from Rs 2,200/mo for building apps. Compare, then pick.","category":"Comparison","icon":"fa-solid fa-scale-balanced","date":"2026-11-27","readMin":8},
  {"file":"cursor-pro-vs-replit-core-pakistan.html","title":"Cursor Pro vs Replit Core in Pakistan: Which Builds Your App?","description":"Cursor Pro vs Replit Core in Pakistan: Cursor from Rs 4,200/mo for AI coding vs Replit Core from Rs 1,850/mo for browser builds. Compare, then pick.","category":"Comparison","icon":"fa-solid fa-scale-balanced","date":"2026-11-27","readMin":8},
  {"file":"edx-premium-price-in-pakistan.html","title":"edX Premium Price in Pakistan: 12 Months of Courses","description":"edX Premium price in Pakistan is Rs 400 for 12 months of courses on a ready-made account. What you get and how to order on WhatsApp.","category":"Buying Guide","icon":"fa-solid fa-building-columns","date":"2026-11-27","readMin":7},
  {"file":"elevenlabs-vs-heygen-pakistan.html","title":"ElevenLabs vs HeyGen in Pakistan: Voice or Video?","description":"ElevenLabs vs HeyGen in Pakistan: ElevenLabs Creator from Rs 2,300/mo for voice cloning vs HeyGen Creator from Rs 5,800 for avatars. Compare, then pick.","category":"Comparison","icon":"fa-solid fa-scale-balanced","date":"2026-11-27","readMin":8},
  {"file":"framer-pro-price-in-pakistan.html","title":"Framer Pro Price in Pakistan: Website Design for Teams","description":"Framer Pro price in Pakistan is Rs 6,650 for 12 months on a ready-made account. What Pro unlocks, who it suits, and how to order on WhatsApp.","category":"Buying Guide","icon":"fa-solid fa-pen-ruler","date":"2026-11-28","readMin":8},
  {"file":"google-ai-ultra-vs-gemini-pro-video-creators.html","title":"Google AI Ultra vs Gemini Pro for Video Creators: Which Buys More Veo?","description":"Google AI Ultra vs Gemini Pro for video creators: compare Flow credits per rupee. Gemini Pro Rs 1,500/yr vs Ultra from Rs 2,500 — which buys more Veo?","category":"Comparison","icon":"fa-solid fa-scale-balanced","date":"2026-11-21","readMin":8},
  {"file":"grammarly-pro-vs-quillbot-pakistan.html","title":"Grammarly Pro vs QuillBot Premium in Pakistan: Which Fixes Your Writing?","description":"Grammarly Pro vs QuillBot Premium in Pakistan: Grammarly from Rs 1,400/mo for grammar and tone vs QuillBot Rs 1,800/mo for paraphrasing. Compare, then pick.","category":"Comparison","icon":"fa-solid fa-scale-balanced","date":"2026-11-27","readMin":7},
  {"file":"higgsfield-vs-kling-ai-pakistan.html","title":"Higgsfield vs Kling AI in Pakistan: Which Video Tool to Pay For?","description":"Higgsfield vs Kling AI in Pakistan: Higgsfield from Rs 6,400 for cinematic camera presets vs Kling from Rs 1,300 for credit-based clips. Compare, then pick.","category":"Comparison","icon":"fa-solid fa-scale-balanced","date":"2026-11-27","readMin":8},
  {"file":"how-to-buy-adobe-creative-cloud-in-pakistan.html","title":"How to Buy Adobe Creative Cloud in Pakistan: Step-by-Step","description":"How to buy Adobe Creative Cloud in Pakistan: from Rs 3,900 for 4 months, Rs 4,000 for 3 months, Rs 7,000 for 6 months or Rs 12,000 for 12 months. Step-by-step WhatsApp order, no card.","category":"Buying Guide","icon":"fa-solid fa-credit-card","date":"2026-11-28","readMin":8},
  {"file":"how-to-buy-capcut-pro-in-pakistan.html","title":"How to Buy CapCut Pro in Pakistan: Step-by-Step Without a Card","description":"How to buy CapCut Pro in Pakistan: plans from Rs 650 a month, WhatsApp order, EasyPaisa or JazzCash payment, activation in 5–30 minutes — no card needed.","category":"Buying Guide","icon":"fa-solid fa-credit-card","date":"2026-11-27","readMin":8},
  {"file":"how-to-buy-chatgpt-business-in-pakistan.html","title":"How to Buy ChatGPT Business in Pakistan: Step-by-Step","description":"How to buy ChatGPT Business in Pakistan: from Rs 4,000 a month for a ready-made account or Rs 5,150 for a dedicated slot. Step-by-step WhatsApp order, PKR payment.","category":"Buying Guide","icon":"fa-solid fa-credit-card","date":"2026-11-28","readMin":8},
  {"file":"how-to-buy-chatgpt-go-in-pakistan.html","title":"How to Buy ChatGPT Go in Pakistan: Step-by-Step","description":"How to buy ChatGPT Go in Pakistan: Rs 2,200 for 6 months or Rs 2,900 for 3 months — step-by-step WhatsApp order, PKR payment, no card needed.","category":"Buying Guide","icon":"fa-solid fa-credit-card","date":"2026-11-27","readMin":8},
  {"file":"how-to-buy-gemini-plus-in-pakistan.html","title":"How to Buy Gemini Plus in Pakistan: Step-by-Step","description":"How to buy Gemini Plus in Pakistan: Rs 600 for 12 months or Rs 650 for 6 months as an activation link. Step-by-step WhatsApp order, PKR payment, no card.","category":"Buying Guide","icon":"fa-solid fa-credit-card","date":"2026-11-28","readMin":7},
  {"file":"how-to-buy-gemini-pro-in-pakistan.html","title":"How to Buy Gemini Pro in Pakistan (Step-by-Step)","description":"How to buy Gemini Pro in Pakistan: Rs 1,500 for 12 months on your own Gmail. Step-by-step WhatsApp order, PKR payment, and activation in 5–30 minutes.","category":"Buying Guide","icon":"fa-solid fa-credit-card","date":"2026-11-24","readMin":8},
  {"file":"how-to-buy-google-ai-ultra-in-pakistan.html","title":"How to Buy Google AI Ultra in Pakistan: Step-by-Step","description":"How to buy Google AI Ultra in Pakistan: Rs 2,500 shared plan, Flow Ultra 20x Rs 30,000, or 25k slot Rs 26,000 — step-by-step WhatsApp order, PKR payment.","category":"Buying Guide","icon":"fa-solid fa-credit-card","date":"2026-11-26","readMin":8},
  {"file":"how-to-buy-linkedin-premium-in-pakistan.html","title":"How to Buy LinkedIn Premium in Pakistan: Step-by-Step","description":"How to buy LinkedIn Premium in Pakistan: from Rs 1,800 for 3 months. Step-by-step WhatsApp order, PKR payment, no international card needed.","category":"Buying Guide","icon":"fa-solid fa-credit-card","date":"2026-11-28","readMin":7},
  {"file":"how-to-buy-manus-pro-in-pakistan.html","title":"How to Buy Manus Pro in Pakistan: Step-by-Step","description":"How to buy Manus Pro in Pakistan: from Rs 2,900 for 1 month or Rs 13,000 for 12 months. Step-by-step WhatsApp order, PKR payment, no card needed.","category":"Buying Guide","icon":"fa-solid fa-credit-card","date":"2026-11-27","readMin":7},
  {"file":"how-to-buy-notion-business-in-pakistan.html","title":"How to Buy Notion Business in Pakistan: Step-by-Step","description":"How to buy Notion Business in Pakistan: Rs 1,250 for 3 months or Rs 4,600 for 12 months as a workspace activation. Step-by-step WhatsApp order, PKR payment, no card.","category":"Buying Guide","icon":"fa-solid fa-credit-card","date":"2026-11-28","readMin":7},
  {"file":"how-to-buy-supergrok-in-pakistan.html","title":"How to Buy SuperGrok in Pakistan: Step-by-Step Without a Card","description":"How to buy SuperGrok in Pakistan: from Rs 3,500 a month on your email. Step-by-step WhatsApp order, PKR payment, no card needed.","category":"Buying Guide","icon":"fa-solid fa-credit-card","date":"2026-11-27","readMin":8},
  {"file":"how-to-buy-youtube-premium-in-pakistan.html","title":"How to Buy YouTube Premium in Pakistan: Step-by-Step","description":"How to buy YouTube Premium in Pakistan: Rs 500 for 1 month, Rs 1,200 for 3 months or Rs 6,200 for 12 months on your own email. Step-by-step WhatsApp order, no card.","category":"Buying Guide","icon":"fa-solid fa-credit-card","date":"2026-11-28","readMin":7},
  {"file":"how-to-use-capcut-pro-for-reels-in-pakistan.html","title":"How to Use CapCut Pro for Reels in Pakistan","description":"How to use CapCut Pro for Reels in Pakistan: a beginner workflow — cut, captions, music and export settings for Instagram Reels, then the Pro upgrade path.","category":"How-to Guide","icon":"fa-solid fa-clapperboard","date":"2026-11-24","readMin":7},
  {"file":"how-to-use-claude-pro-for-coding-pakistan.html","title":"How to Use Claude Pro for Coding in Pakistan: A Beginner's Workflow","description":"How to use Claude Pro for coding in Pakistan: a beginner workflow — prompts, debugging, refactors and the Claude API route for heavier use. Pro is $20/mo officially.","category":"How-To Guide","icon":"fa-solid fa-laptop-code","date":"2026-11-27","readMin":8},
  {"file":"how-to-use-gamma-pro-for-presentations-in-pakistan.html","title":"How to Use Gamma Pro for Presentations in Pakistan: Decks in Minutes","description":"How to use Gamma Pro for presentations in Pakistan: prompt-to-deck, themes, PDF and PowerPoint export — Gamma Pro from Rs 2,400 for 1 month or Rs 9,500 for 12 months.","category":"How-To Guide","icon":"fa-solid fa-graduation-cap","date":"2026-11-28","readMin":8},
  {"file":"how-to-use-gemini-plus-in-pakistan.html","title":"How to Use Gemini Plus in Pakistan: Study, Writing and Everyday Help","description":"How to use Gemini Plus in Pakistan: study, writing and everyday help inside Google apps — Gemini Plus Rs 600 for 12 months or Rs 650 for 6 months.","category":"How-To Guide","icon":"fa-solid fa-graduation-cap","date":"2026-11-28","readMin":8},
  {"file":"how-to-use-gemini-pro-for-study-in-pakistan.html","title":"How to Use Gemini Pro for Study in Pakistan: Notes, Summaries, Exam Prep","description":"How to use Gemini Pro for study in Pakistan: notes, summaries and exam prep in Gmail and Docs. Gemini Pro is Rs 1,500 a year on your Gmail.","category":"How-To Guide","icon":"fa-solid fa-graduation-cap","date":"2026-11-26","readMin":8},
  {"file":"how-to-use-manus-pro-for-research-in-pakistan.html","title":"How to Use Manus Pro for Research in Pakistan: Reports, Slides, Data","description":"How to use Manus Pro for research in Pakistan: briefs, reports, slides and data — Manus Pro from Rs 2,900 for 1 month or Rs 13,000 for 12 months.","category":"How-To Guide","icon":"fa-solid fa-graduation-cap","date":"2026-11-28","readMin":8},
  {"file":"how-to-use-supergrok-in-pakistan.html","title":"How to Use SuperGrok in Pakistan: X Search, Grok and Premium+","description":"How to use SuperGrok in Pakistan: real-time X search, Grok chat, image generation and Premium+ perks. SuperGrok from Rs 3,500 a month on WhatsApp.","category":"How-To Guide","icon":"fa-solid fa-laptop-code","date":"2026-11-28","readMin":9},
  {"file":"how-to-use-veo-3-in-google-flow.html","title":"How to Use Veo 3 in Google Flow: A Beginner's Guide from Pakistan","description":"How to use Veo 3 in Google Flow from Pakistan: open Flow, use free daily credits, then Gemini Pro Rs 1,500/yr or Google AI Ultra from Rs 2,500 for more.","category":"How-to Guide","icon":"fa-solid fa-clapperboard","date":"2026-11-21","readMin":8},
  {"file":"ideogram-price-in-pakistan.html","title":"Ideogram Price in Pakistan: Plus Plans for AI Images","description":"Ideogram price in Pakistan: Ideogram Plus is Rs 2,400 on a ready-made account. One plan only — what you get, how to order, and who should buy it.","category":"Buying Guide","icon":"fa-solid fa-image","date":"2026-11-21","readMin":7},
  {"file":"manus-pro-vs-genspark-plus-pakistan.html","title":"Manus Pro vs Genspark Plus in Pakistan: Which AI Agent Does More?","description":"Manus Pro vs Genspark Plus in Pakistan: Manus from Rs 2,900/mo for autonomous research vs Genspark Rs 5,300/mo for slides and search. Compare, then pick.","category":"Comparison","icon":"fa-solid fa-scale-balanced","date":"2026-11-27","readMin":8},
  {"file":"muse-ai-tokens-price-in-pakistan.html","title":"Muse AI Tokens Price in Pakistan: 1B Tokens from Rs 300","description":"Muse AI tokens price in Pakistan: 1B tokens for Rs 300 or 31B tokens for Rs 1,500, with API key access. What a billion tokens buys and how to order.","category":"Buying Guide","icon":"fa-solid fa-key","date":"2026-11-27","readMin":7},
  {"file":"n8n-vs-gumloop-pakistan.html","title":"n8n vs Gumloop in Pakistan: Which Automates Your Work?","description":"n8n vs Gumloop in Pakistan: n8n Starter Rs 6,500/12mo for self-hosted workflows vs Gumloop Pro Rs 4,550/12mo for no-code agents. Compare, then pick.","category":"Comparison","icon":"fa-solid fa-scale-balanced","date":"2026-11-27","readMin":8},
  {"file":"nordvpn-price-in-pakistan.html","title":"NordVPN Price in Pakistan: Monthly Access on Your Email","description":"NordVPN price in Pakistan is Rs 2,500 a month, activated on your own email. What the monthly plan includes, how it compares to Surfshark and HMA, and how to order.","category":"Buying Guide","icon":"fa-solid fa-shield-halved","date":"2026-11-24","readMin":7},
  {"file":"picsart-pro-vs-canva-pro-pakistan.html","title":"Picsart Pro vs Canva Pro in Pakistan: Which Design App to Buy?","description":"Picsart Pro vs Canva Pro in Pakistan: Picsart Rs 3,500/11mo for phone photo editing vs Canva Pro Rs 400/yr for templates and brand kits. Compare, then pick.","category":"Comparison","icon":"fa-solid fa-scale-balanced","date":"2026-11-27","readMin":7},
  {"file":"render-credits-price-in-pakistan.html","title":"Render Credits Price in Pakistan: Coupons for Developers","description":"Render credits price in Pakistan: Rs 2,500 gets you a $50 Render credit coupon, delivered on WhatsApp. What $50 covers and how to order.","category":"Buying Guide","icon":"fa-solid fa-server","date":"2026-11-27","readMin":7},
  {"file":"resend-price-in-pakistan.html","title":"Resend Price in Pakistan: Email API for Developers","description":"Resend price in Pakistan is Rs 15,850 for 12 months of Resend Pro. Send transactional email from your app and order on WhatsApp.","category":"Buying Guide","icon":"fa-solid fa-envelope","date":"2026-11-22","readMin":7},
  {"file":"storyblocks-price-in-pakistan.html","title":"Storyblocks Price in Pakistan: Unlimited Downloads for a Month","description":"Storyblocks price in Pakistan is Rs 3,400 for 1 month of unlimited downloads on a ready-made account. What the Unlimited plan includes and when it beats Envato.","category":"Buying Guide","icon":"fa-solid fa-photo-film","date":"2026-11-24","readMin":6},
  {"file":"supergrok-vs-chatgpt-plus-pakistan.html","title":"SuperGrok vs ChatGPT Plus in Pakistan: Which Flagship Chat to Pay For?","description":"SuperGrok vs ChatGPT Plus in Pakistan: SuperGrok from Rs 3,500 vs Plus $20/mo. Compare Grok’s X search with ChatGPT’s tools, then pick the right flagship.","category":"Comparison","icon":"fa-solid fa-scale-balanced","date":"2026-11-26","readMin":8},
  {"file":"supergrok-vs-gemini-pro-pakistan.html","title":"SuperGrok vs Gemini Pro in Pakistan: Which Chat Plan to Pay For?","description":"SuperGrok vs Gemini Pro in Pakistan: SuperGrok from Rs 3,500/mo with X search vs Gemini Pro Rs 1,500/yr inside Google apps. Compare, then pick.","category":"Comparison","icon":"fa-solid fa-scale-balanced","date":"2026-11-28","readMin":8},
  {"file":"surfshark-vs-hma-vpn-pakistan.html","title":"Surfshark vs HMA VPN in Pakistan: Which Is Worth It?","description":"Surfshark vs HMA VPN in Pakistan: Surfshark from Rs 400 a month (shared) vs HMA Rs 5,500 for a yearly key. Compare price, devices and access, then pick.","category":"Comparison","icon":"fa-solid fa-scale-balanced","date":"2026-11-23","readMin":8},
  {"file":"udemy-personal-price-in-pakistan.html","title":"Udemy Personal Price in Pakistan: 1 Month of Courses","description":"Udemy Personal price in Pakistan is Rs 1,250 for 1 month of courses on a ready-made account. What you get and how to order on WhatsApp.","category":"Buying Guide","icon":"fa-solid fa-graduation-cap","date":"2026-11-27","readMin":7},
  {"file":"warp-build-price-in-pakistan.html","title":"Warp Build Price in Pakistan: CI/CD for Developers","description":"Warp Build price in Pakistan is Rs 4,800 for 12 months of CI/CD for developers. What the Premium Plan covers and how to order on WhatsApp.","category":"Buying Guide","icon":"fa-solid fa-gears","date":"2026-11-27","readMin":7},
  {"file":"windows-10-11-pro-key-price-in-pakistan.html","title":"Windows 10/11 Pro Key Price in Pakistan: Lifetime Licence","description":"Windows 10/11 Pro key price in Pakistan: Rs 2,000 for a lifetime retail licence key. What a retail key is, how to activate, and what Pro adds over Home.","category":"Buying Guide","icon":"fa-brands fa-windows","date":"2026-11-24","readMin":7},
  {"file":"xbox-gift-card-price-in-pakistan.html","title":"Xbox Gift Card Price in Pakistan: Codes and Game Pass","description":"Xbox gift card price in Pakistan is Rs 600 for a random voucher or Rs 1,800 for a 1-month code. Digital delivery on WhatsApp — order in PKR.","category":"Buying Guide","icon":"fa-solid fa-gamepad","date":"2026-11-23","readMin":7},
  {"file":"chatgpt-plus-price-in-pakistan.html","title":"ChatGPT Plus Price in Pakistan: Rs 2,800 With 25-Day Warranty","description":"ChatGPT Plus price in Pakistan is Rs 2,800 for 1 month at MALIK DATA CENTRE with a 25-day warranty. Officially $20/month (Rs 4,900 App Store) - compare and buy in PKR, no card needed.","category":"Buying Guide","icon":"fa-solid fa-wallet","date":"2026-11-19","readMin":7},
  {"file":"cheapest-muse-ai-tokens-in-pakistan.html","title":"Cheapest Muse AI Tokens in Pakistan: Real Prices Compared","description":"Cheapest Muse AI tokens in Pakistan compared honestly: 1B pack Rs 300, 31B pack Rs 2,000, refills Rs 500 per billion - and the per-token maths behind each.","category":"Buying Guide","icon":"fa-solid fa-credit-card","date":"2026-11-29","readMin":7},
  {"file":"how-to-buy-muse-ai-tokens-in-pakistan.html","title":"How to Buy Muse AI Tokens in Pakistan: Step-by-Step","description":"How to buy Muse AI tokens in Pakistan: 1B tokens for Rs 300 or 31B for Rs 2,000, refills Rs 500 per billion. Step-by-step WhatsApp order, PKR payment, no card.","category":"Buying Guide","icon":"fa-solid fa-credit-card","date":"2026-11-29","readMin":7},
  {"file":"muse-ai-31-billion-tokens-pack.html","title":"Muse AI 31 Billion Tokens Pack: Who Needs It and What It Costs","description":"The Muse AI 31B pack costs Rs 2,000 for 31 billion tokens - about Rs 65 per billion. Who should buy it, what it runs, and how it compares with refills.","category":"Buying Guide","icon":"fa-solid fa-key","date":"2026-11-29","readMin":7},
  {"file":"muse-ai-token-refill-guide.html","title":"Muse AI Token Refill Guide: Top Up at Rs 500 per Billion","description":"Muse AI token refilling costs Rs 500 per billion tokens, added to your existing key. How refills work, when to refill and when a new pack is cheaper.","category":"How-To Guide","icon":"fa-solid fa-rotate-right","date":"2026-11-29","readMin":6},
  {"file":"muse-ai-tokens-for-developers-and-agencies.html","title":"Muse AI Tokens for Developers and Agencies in Pakistan","description":"Muse AI tokens for developers and agencies in Pakistan: 1B for Rs 300 to prototype, 31B for Rs 2,000 for production, refills Rs 500 per billion for client work.","category":"Use Case","icon":"fa-solid fa-code","date":"2026-11-29","readMin":8},
  {"file":"muse-ai-tokens-vs-subscription.html","title":"Muse AI Tokens vs a Monthly AI Subscription: Which Costs Less?","description":"Muse AI tokens vs a monthly subscription: tokens cost Rs 300 (1B) or Rs 2,000 (31B), paid once and spent by your software; a subscription is a monthly chat login for one person.","category":"Comparison","icon":"fa-solid fa-scale-balanced","date":"2026-11-29","readMin":7},
];

exports.comparisons = [
  {
    slug: "gemini-pro-vs-google-ai-ultra",
    title: "Gemini Pro vs Google AI Ultra: Which Google AI Plan Should You Buy?",
    short: "Gemini Pro vs Google AI Ultra",
    lead: "Both plans run on Google's Gemini models. The real difference is how much video generation and usage you need, and how much you want to spend each month.",
    cols: ["gemini-pro", "google-ai-ultra"],
    rows: [
      ["Best for", "Study, research, writing and Google Workspace", "Heavy AI video (Veo, Flow) and top usage limits"],
      ["Gemini model", "Gemini Pro", "Gemini Ultra plus all Pro features"],
      ["Video generation", "Limited (with plan credits)", "Veo in Gemini and Flow, much higher limits"],
      ["Cloud storage", "Included (see plan)", "Included on official family plans"],
      ["Typical duration", "12 months", "1 month"],
      ["Access options", "Your own Google account", "Shared base, family invitation or dedicated slot"]
    ],
    verdict: [
      ["Students, writers and office users", "gemini-pro"],
      ["Video creators and agencies", "google-ai-ultra"],
      ["Trying Ultra video features on a budget", "google-ai-ultra"]
    ],
    faqs: [
      ["Can I upgrade from Pro to Ultra later?", "Yes. Start with Gemini Pro and message us on WhatsApp when you need Ultra. We will suggest the right Ultra option for your usage."]
    ]
  },
  {
    slug: "cursor-vs-replit-vs-lovable",
    title: "Cursor vs Replit vs Lovable: Which AI Coding Tool Should You Buy?",
    short: "Cursor vs Replit vs Lovable",
    lead: "All three let AI write code for you, but they suit very different people. Here is how to choose without wasting a month's subscription.",
    cols: ["cursor-pro", "replit-core", "lovable-pro"],
    rows: [
      ["Who it is for", "Developers working on their own codebase", "Coders who want everything in the browser", "Non-coders and founders building apps from prompts"],
      ["Where it runs", "Desktop editor (VS Code based)", "Browser IDE with hosting", "Browser, prompt-to-app builder"],
      ["Coding knowledge needed", "Yes", "Some", "Little to none"],
      ["Hosting and deploy", "Bring your own", "Built in", "Built in, one-click publish"],
      ["Pricing model", "Monthly or yearly plan", "Yearly plan or $100 credit account", "Monthly credit packs (200 to 600)"]
    ],
    verdict: [
      ["Professional developers and CS students", "cursor-pro"],
      ["Learning to code or coding from any device", "replit-core"],
      ["Launching an MVP or client website fast", "lovable-pro"]
    ],
    faqs: [
      ["Can I use two of these tools together?", "Many builders design the first version in Lovable, then continue in Cursor once the project grows. Start with one and add the other when you need it."]
    ]
  },
  {
    slug: "elevenlabs-vs-heygen",
    title: "ElevenLabs vs HeyGen: AI Voice or AI Avatar Videos?",
    short: "ElevenLabs vs HeyGen",
    lead: "ElevenLabs makes voices. HeyGen makes presenter videos with avatars. Faceless YouTube channels often use one or both, so pick based on what your content actually needs.",
    cols: ["elevenlabs-creator", "heygen"],
    rows: [
      ["Main output", "Voiceovers, narration, dubbing", "Talking-avatar videos, video translation"],
      ["Best for", "Faceless channels, audiobooks, ads", "Courses, explainers, multilingual ads"],
      ["Voice cloning", "Yes (professional cloning on Creator)", "Yes, with avatar"],
      ["Video editing needed", "Yes, add voice to your own edit", "Less, video is generated for you"],
      ["Plan duration", "12 months", "Credit-based plan"]
    ],
    verdict: [
      ["Narration-based faceless YouTube", "elevenlabs-creator"],
      ["Courses and presenter-style videos", "heygen"]
    ],
    faqs: []
  },
  {
    slug: "nordvpn-vs-surfshark",
    title: "NordVPN vs Surfshark: Which VPN Should You Buy in 2026?",
    short: "NordVPN vs Surfshark",
    lead: "Both are well-known premium VPNs. The choice usually comes down to budget and whether you want the account on your own email.",
    cols: ["nordvpn", "surfshark-vpn"],
    rows: [
      ["Access type", "Activated on your own email", "Shared premium account"],
      ["Best for", "Privacy-focused users and freelancers", "Lowest-cost premium VPN"],
      ["Devices", "Several devices", "Many devices"],
      ["Duration", "Monthly", "Monthly"]
    ],
    verdict: [
      ["Freelancers who want their own account", "nordvpn"],
      ["Budget buyers", "surfshark-vpn"]
    ],
    faqs: []
  }
];

// Existing blog articles that also act as comparisons (linked from the hub)
exports.blogComparisons = [
  ["ChatGPT vs SuperGrok vs Gemini: buying guide", "blog/chatgpt-vs-super-grok-pakistan-guide.html"],
  ["Canva Pro vs Adobe Creative Cloud", "blog/canva-pro-vs-adobe-creative-cloud.html"]
];

exports.faqs = [
  { cat: "Ordering & delivery", items: [
    ["How do I order?", "Choose a plan in the catalog or on any tool page and tap Buy Now. Enter your name and WhatsApp number, then send the payment screenshot on WhatsApp. We confirm and activate your plan."],
    ["How long does activation take?", "Most activations finish 5 to 30 minutes after we confirm your payment. Email activations and family invitations are sent as soon as we receive your email address on WhatsApp."],
    ["Do I get a setup guide?", "Yes. Every delivery comes with step-by-step setup instructions (text, screenshots or video) on WhatsApp."],
    ["Can I order several tools at once?", "Yes. Add several tools to the cart on the homepage and check out once. The full order is sent to us together."]
  ]},
  { cat: "Payments", items: [
    ["Do you sell outside Pakistan?", "Yes. We serve customers worldwide, including the UK, USA, Canada, UAE, Saudi Arabia, Qatar, Europe, India and Bangladesh. Every plan is delivered online, on your email or as login details on WhatsApp, so your location does not matter."],
    ["Which payment methods do you accept?", "Worldwide: USDT via Binance (BEP20 or TRC20). In Pakistan: EasyPaisa, JazzCash, NayaPay, UPaisa, Meezan Bank and bank transfer."],
    ["How can international customers pay?", "Tell our team on WhatsApp that you want to pay in USDT. We confirm the exact USDT amount and share the official wallet address. Always choose the correct network, because coins sent on the wrong network cannot be recovered."],
    ["How do I apply a coupon code?", "Enter the code in the coupon box above the catalog. The discount is applied to your cart total and included in your WhatsApp order message."]
  ]},
  { cat: "Privacy & accounts", items: [
    ["What is the difference between private and shared accounts?", "Private (on client email) plans are activated on your own email, so your chats, files and history stay with you. Shared plans are lower-cost logins used by more than one buyer. Every plan is labelled so you can choose before paying."],
    ["Do you ask for my email password?", "No. We never need your email password. For email activations we only need your email address, and invitations arrive in your inbox."],
    ["What should I keep in mind on a shared account?", "Do not change the password or account details, and do not store private or confidential work on a shared login. Back up important files to your own device."]
  ]},
  { cat: "Warranty & refunds", items: [
    ["How do I claim warranty?", "Send a screenshot of the error to our WhatsApp support during the warranty period. We fix or replace the account, usually within 10 to 30 minutes."],
    ["When do I get a refund?", "If we cannot deliver your plan, you get a full refund. If an active plan develops an issue during warranty that we cannot fix or replace, we refund the remaining value. See the Refund Policy for details."],
    ["How long is the warranty?", "Each plan shows its warranty period. Most plans are covered for their full duration."]
  ]}
];

exports.services = {
  social: {
    slug: "social-media-services",
    title: "Social Media Services",
    eyebrow: "Growth & management",
    lead: "Content, channel setup, page management and ad campaigns for YouTube, Facebook, Instagram, TikTok and WhatsApp. Tell us your platform and goal, and we will send a clear quote on WhatsApp.",
    items: [
      ["fa-brands fa-youtube", "YouTube channel setup & SEO", "Channel branding, titles, descriptions, tags and playlists set up so your videos are easier to find."],
      ["fa-solid fa-image", "Thumbnails & post design", "Eye-catching thumbnails, reels covers and post creatives made with Canva Pro and Adobe."],
      ["fa-brands fa-facebook", "Facebook & Instagram page management", "Regular posting, captions and inbox handling for business pages."],
      ["fa-solid fa-bullhorn", "Meta ads campaign setup", "Targeting, creatives and budget setup for Facebook and Instagram ads that reach buyers in your target countries."],
      ["fa-brands fa-tiktok", "TikTok & Reels content", "Short-form video editing with CapCut Pro and AI tools for consistent posting."],
      ["fa-brands fa-whatsapp", "WhatsApp Channel & Business setup", "WhatsApp Business catalog, quick replies and channel setup for stores."]
    ],
    formFields: ["platform", "goal", "budget"],
    note: "We will confirm scope, timeline and price in writing on WhatsApp before you pay."
  },
  automation: {
    slug: "ai-automation-services",
    title: "AI Automation Services",
    eyebrow: "Done-for-you automation",
    lead: "We build AI chatbots and automations that save your team hours every week, using n8n, Gumloop, OpenAI, Claude and Gemini. You keep ownership of everything we build.",
    items: [
      ["fa-brands fa-whatsapp", "WhatsApp AI chatbot", "Answer customer questions, share prices and take orders automatically, 24/7."],
      ["fa-solid fa-diagram-project", "n8n workflow automation", "Connect forms, sheets, CRMs and email so data moves on its own."],
      ["fa-solid fa-user-plus", "Lead capture & follow-up", "Capture leads from ads and websites, qualify them with AI and follow up automatically."],
      ["fa-solid fa-pen-fancy", "AI content pipelines", "Generate drafts for posts, product descriptions and emails in your brand voice."],
      ["fa-solid fa-robot", "Custom GPTs & AI agents", "Assistants trained on your documents for support, sales or internal use."],
      ["fa-solid fa-globe", "AI-built websites & apps", "Landing pages and simple web apps built fast with Lovable and Cursor."]
    ],
    steps: [
      ["Free consultation", "Tell us what takes your team the most time."],
      ["Written proposal", "We send scope, tools, timeline and a fixed price."],
      ["Build & test", "We build the automation and test it with your real data."],
      ["Handover & support", "You get access, a short training video and support after launch."]
    ],
    formFields: ["business", "task", "budget"]
  },
  api: {
    slug: "enterprise-ai-api-credits",
    title: "Enterprise AI API Credits",
    eyebrow: "For developers & businesses",
    lead: "Need API access for Claude, OpenAI, Gemini or DeepSeek in your product, chatbot or automation? Tell us your monthly volume and we will send a custom quote in USD, USDT or PKR.",
    items: [
      ["fa-solid fa-plug", "Claude API token packs", "Ready token packs for apps and bots. Every Claude API pack is price on request."],
      ["fa-solid fa-microchip", "OpenAI, Gemini & DeepSeek", "Volume credits for other major model providers on request."],
      ["fa-solid fa-file-invoice", "Flexible payment", "USDT for teams anywhere in the world, or PKR via bank and wallets in Pakistan."],
      ["fa-solid fa-headset", "Integration help", "Setup help for n8n, Python, Node and popular SDKs."]
    ],
    formFields: ["provider", "volume", "usecase"]
  }
};
