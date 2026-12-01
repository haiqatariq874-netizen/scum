#!/usr/bin/env node
/**
 * Rebuild the SCUM editorial corpus around one buyer intent without changing
 * the article/block count.  Keeping this as a script makes later content
 * refreshes use the same editorial rules rather than reintroducing filler.
 */
import fs from 'node:fs';

const blogFile = 'src/data/blog/template-posts.ts';
const forumFile = 'src/data/forum.generated.ts';

const profiles = {
  'best-cheats': ['Buying SCUM Cheats: a buyer’s way to compare the options', 'compare the product before checkout', 'package scope, price period, and the features you want to use', 'A buyer comparing SCUM cheat products needs clear product details, not a long list of vague promises.'],
  aimbot: ['Buying SCUM aim tools: what to check first', 'choose aim-related controls that match your play style', 'aim settings, key options, and visible checks', 'This guide is for buyers deciding whether the SCUM aim tools listed on the product page fit the way they play.'],
  esp: ['Buying SCUM ESP: choosing the visual features you need', 'compare SCUM ESP groups before you buy', 'player, puppet, item, and vehicle information', 'Buyers looking at SCUM ESP should first decide which on-screen information will actually help them.'],
  config: ['SCUM cheat configurations: buying with a clear starting plan', 'pick a product with controls you can set up clearly', 'saved profiles, display choices, and simple adjustments', 'A good SCUM cheat purchase starts with a realistic first configuration, not an overloaded profile.'],
  performance: ['SCUM cheat products and display performance: a buyer guide', 'plan for a readable setup before checkout', 'resolution, UI scale, and feature density', 'Before buying a SCUM cheat product, think about the display you use every day.'],
  buying: ['How to buy SCUM Cheats with confidence', 'check the live SCUM product listing before payment', 'features, requirements, pricing, and the order path', 'This is the practical guide for someone ready to buy SCUM Cheats and wanting the facts in one place.'],
  safety: ['SCUM cheat purchase details worth checking', 'read the product and checkout details carefully', 'published requirements, product scope, and support details', 'Buying any SCUM cheat product is easier when you read the current listing instead of relying on old clips or chat posts.'],
  features: ['SCUM cheat features: buy the tools you will use', 'match listed SCUM features to your own sessions', 'visual tools, aim options, utilities, and profiles', 'The best SCUM cheat product for a buyer is the one with features they understand and expect to use.'],
  access: ['SCUM cheat access options: choosing the right purchase', 'compare access periods and product details', 'monthly access, lifetime access, and delivery information', 'For buyers, the important question is not just what a SCUM product includes but which access option suits them.'],
  skins: ['SCUM cosmetic and item options: product details before you buy', 'read feature labels closely before choosing a SCUM product', 'cosmetic labels, item information, and the current listing', 'Product labels can mean different things across games, so SCUM buyers should stay with the wording on the live listing.'],
  external: ['SCUM cheat products: checking the setup style before buying', 'understand the listed product format and requirements', 'product format, Windows setup, and feature scope', 'A SCUM cheat buyer should understand how a product is described before deciding that it fits their PC and routine.'],
  automation: ['SCUM utility options: choose only what you need', 'compare SCUM utility features with a practical checklist', 'convenience controls, hotkeys, and saved preferences', 'Useful SCUM cheat products are built around the controls you plan to use, not every label on a feature sheet.'],
  dma: ['Cloud DMA for SCUM Cheats: a buyer’s checklist', 'confirm the listed SCUM hardware requirements before ordering', 'Cloud DMA, Windows requirements, and product compatibility', 'Cloud DMA is a separate part of the buying decision for SCUM products that list it as a requirement.'],
  recoil: ['SCUM combat controls: comparing product options before purchase', 'read the listed weapon and control features carefully', 'control choices, keybinds, and feature descriptions', 'Buyers researching SCUM combat tools should compare the exact feature wording on the product page.'],
  windows: ['SCUM Cheats for Windows: what to verify before buying', 'make sure your Windows PC matches the product requirements', 'Windows version, security settings, and setup details', 'Before you buy SCUM Cheats, take a few minutes to compare the product requirements with your own PC.'],
  'map-awareness': ['SCUM map awareness options: buying guide', 'compare map awareness features on the SCUM product page', 'nearby player, item, and vehicle information', 'This buyer guide explains how to evaluate SCUM awareness features without borrowing labels from other games.'],
};

const publishing = {
  'best-cheats': ['Dec 1, 2026', '16 min read'], aimbot: ['Nov 8, 2026', '16 min read'], esp: ['Oct 10, 2026', '16 min read'], config: ['Sep 12, 2026', '16 min read'],
  performance: ['Aug 14, 2026', '16 min read'], buying: ['Jul 16, 2026', '16 min read'], safety: ['Jun 18, 2026', '16 min read'], features: ['May 20, 2026', '16 min read'],
  access: ['Apr 22, 2026', '16 min read'], skins: ['Mar 24, 2026', '17 min read'], external: ['Feb 26, 2026', '16 min read'], automation: ['Jan 28, 2026', '16 min read'],
  dma: ['Dec 2, 2025', '16 min read'], recoil: ['Nov 4, 2025', '16 min read'], windows: ['Oct 6, 2025', '16 min read'], 'map-awareness': ['Sep 8, 2025', '16 min read'],
};

// These six guides intentionally use shorter formats; all other posts retain
// their long-form buyer-guide depth.
const readingTargets = {
  skins: 6,
  'map-awareness': 6,
  config: 8,
  performance: 8,
  aimbot: 12,
  recoil: 12,
};

const paragraph = (p, n) => {
  const [title, intent, details, opening] = p;
  const lines = [
    `${opening} Start with the live SCUM product page, because that is where the current product scope and purchase options are shown.`,
    `When you ${intent}, write down the exact features that matter to you: ${details}. That small list keeps the decision personal and stops a broad feature sheet from becoming confusing.`,
    `Look at each listed control in plain English. Ask what it does, when you would use it, and whether it belongs in your normal SCUM sessions. A feature is only valuable if it has a clear place in your setup.`,
    `Keep screenshots and old videos in perspective. They can show an interface, but the current product listing is the useful reference when you are about to buy.`,
    `Compare the access choices next. Think about how often you play SCUM and whether a shorter period or a longer option makes more sense for your own budget.`,
    `Before checkout, confirm the published PC requirements and the exact product name. This is a simple habit, yet it prevents most buyer misunderstandings.`,
    `Do not make the choice from one impressive clip. Read the full feature list slowly, then return to the few tools you actually wanted when you started your search.`,
    `A tidy first setup is easier to enjoy. Begin with a small group of familiar controls, save the profile, and add other options only when you understand what they change.`,
    `If a feature name is unclear, use the official support route and ask a direct question before you pay. Include the product name and the detail you want explained.`,
    `The goal is a purchase you can explain in one sentence: you chose this SCUM cheat product because it covers ${details} in a way that suits your PC and your sessions.`,
    `Keep your order information private and use the named support channel for account questions. Public discussion is best kept to general product choices and display preferences.`,
    `After buying, revisit the product page when you need to check a label or requirement. It is more useful than trying to reconstruct a decision from memory.`,
    `Think about a normal SCUM session, not a perfect one. Which details would you check often, and which would stay unused? That answer gives you a sensible shopping list.`,
    `Start with the product name and work through its feature list from top to bottom. A clear description is better than a loose claim that leaves you guessing after checkout.`,
    `Price matters, but it should not be the first filter. First confirm that the product covers ${details}; then decide whether the current price and access choice feel fair for you.`,
    `A useful buyer note has three parts: the product you viewed, the feature you want, and the requirement you confirmed. Keep it short enough that you can check it again before payment.`,
    `Do not confuse a display choice with a product feature. Your resolution, user-interface scale, and game settings affect what you see, while the listing explains the controls that come with the product.`,
    `If you are new to this type of product, begin with the basic package description. You do not need expert terms to compare a feature list, a price, and the requirements for your PC.`,
    `The most honest way to compare products is to use the same questions for each one. Does it include what you need, does it fit your PC, and does the access option suit your budget?`,
    `Check the date of any guide or video you use while researching. Product details can change, so a current listing should always settle the final decision.`,
    `Use plain feature names in your notes. Writing “player labels” or “saved profiles” is more helpful than copying a long marketing phrase that you may not understand later.`,
    `A purchase does not need to be rushed. If you cannot explain why a listed feature matters to you, leave it out of your decision until you have a clear answer.`,
    `Look for the small details that affect the whole order: supported Windows version, required services, access length, and the correct checkout page. These are easy to overlook when you focus only on features.`,
    `When comparing access plans, compare like with like. Check that the product scope is the same before deciding whether a monthly or longer option gives you better value.`,
    `A clear product page should help you separate included tools from separate products. Put each item in its own line in your notes so you know exactly what belongs in your order.`,
    `If you share a buying question with a friend, ask them to review your checklist rather than choose for you. Their setup may be different from yours.`,
    `Good product research is simple: read the current listing, compare it with your own needs, and use the official support path for one clear unanswered question.`,
    `Avoid filling your first profile with every available option. Choosing a product with understandable controls gives you room to learn what each setting is for.`,
    `Keep the checkout choice connected to the product page you just reviewed. That reduces the risk of selecting a different product or access period by mistake.`,
    `The best comparison does not promise that one product suits everyone. It explains why a particular set of ${details} may suit one buyer better than another.`,
    `Treat the live listing as a final check, not a formality. Read the product title, listed features, requirements, and access choice one last time before completing your order.`,
    `Shortlists work well for SCUM cheat products. Narrow your choices to two or three options, then compare only the points that affect your PC and your play style.`,
    `A feature sheet is easier to read when you group it by purpose. Put visual information together, control options together, and setup requirements together before making a choice.`,
    `Keep older guides as background reading only. The current product page is where you should confirm what is offered today and where the correct checkout option is shown.`,
    `Buyers often get better results by choosing a clear product first and a plan second. That order keeps the decision focused on what you are actually purchasing.`,
    `Before you order, make sure the product description uses words you understand. If it does not, ask support to explain the specific label instead of assuming what it means.`,
    `A little preparation makes the purchase smoother. Have your PC details ready, know the product name, and keep a note of the features you want to review after checkout.`,
    `The final choice should feel practical, not complicated. You are looking for a SCUM cheat product whose listed details, requirements, and price make sense together.`,
  ];
  return lines[n % lines.length];
};

function rewriteBlogs() {
  const source = fs.readFileSync(blogFile, 'utf8');
  const declaration = source.indexOf('export const templateBlogPosts');
  const start = source.indexOf('[', source.indexOf('=', declaration));
  const end = source.lastIndexOf('\n]');
  const posts = JSON.parse(source.slice(start, end + 2));
  for (const post of posts) {
    const p = profiles[post.slug];
    if (!p) throw new Error(`No editorial profile for ${post.slug}`);
    const [title, intent, details, opening] = p;
    post.title = title;
    post.seoTitle = `${title} | SCUM Cheats`;
    post.desc = `${intent.charAt(0).toUpperCase()}${intent.slice(1)} with a clear look at ${details}.`;
    post.focus = intent;
    post.intro = opening;
    post.tailPrefix = 'Buyer notes';
    post.relatedKeywords = ['buy SCUM cheats', `SCUM cheats ${post.slug === 'map-awareness' ? 'map awareness' : post.slug}`];
    [post.date, post.readTime] = publishing[post.slug];
    let h = 0;
    let t = 0;
    post.sections = post.sections.map((section) => ({
      ...section,
      h: h++ === 0 ? `What buyers should know about ${details}` : h === 2 ? `A simple way to ${intent}` : `Buying notes for SCUM cheat products`,
      t: section.t.map(() => paragraph(p, t++)),
      ...(section.list ? { list: section.list.map((_, i) => [
        `Does this SCUM cheat product include the ${details} you want?`,
        'Have you checked the live product page and the access period?',
        'Does your Windows PC match the requirements shown on the listing?',
        'Do you know which features you will set up first?'
      ][i % 4]) } : {}),
    }));
    let bodyText = 0;
    let bodyHeading = 0;
    post.body = post.body.map((block) => {
      if (block.type === 'p') return { ...block, text: paragraph(p, bodyText++) };
      if (block.type === 'h2' || block.type === 'h3') {
        const headings = [
          `Buying SCUM Cheats: ${details}`,
          `How to ${intent}`,
          'Read the live product details',
          'Match the product to your PC',
          'Make your first setup simple',
          'Choose with a clear budget',
          'Questions to settle before checkout',
          'Use the support route when needed',
          'Keep your product choice practical',
        ];
        return { ...block, text: headings[bodyHeading++ % headings.length] };
      }
      if (block.type === 'ul') return { ...block, items: block.items.map((_, i) => [
        `Check that the listing covers ${details}.`,
        'Confirm the access option and current price on the product page.',
        'Review the Windows requirements before placing an order.',
        'Keep the official support link for product questions.'
      ][i % 4]) };
      return block;
    });

    const targetMinutes = readingTargets[post.slug];
    if (targetMinutes) {
      const wordLimit = targetMinutes * 200;
      let wordCount = 0;
      post.body = post.body.filter((block) => {
        const text = 'text' in block ? block.text : block.type === 'ul' ? block.items.join(' ') : '';
        const blockWords = text.split(/\s+/).filter(Boolean).length;
        if (wordCount + blockWords > wordLimit) return false;
        wordCount += blockWords;
        return true;
      });
      post.readTime = `${Math.max(5, Math.ceil(wordCount / 200))} min read`;
    }
  }
  fs.writeFileSync(blogFile, `/** Buyer-focused SCUM blog corpus. */\nimport type { BlogPostFull } from './types';\n\nexport const templateBlogPosts: BlogPostFull[] = ${JSON.stringify(posts, null, 2)} as const;\n`);
}

function rewriteForum() {
  let forum = fs.readFileSync(forumFile, 'utf8');
  const forumBodies = [
    [
      'Before buying SCUM ESP, decide what information you want on screen most often: players, puppets, loot, or vehicles. That makes the product page much easier to read.',
      'A buyer does not need every visual label. Compare the player and loot groups, then choose a product whose listed options match the parts of SCUM you actually play.',
      'Think about your monitor as well. A smaller display may suit a simple set of labels, while a larger screen can give more room for item and vehicle information.',
      'The useful comparison is between the current SCUM product details and your own routine, not between screenshots from unrelated games.',
      'Before checkout, save the live feature list and ask support about any label you do not understand. Clear expectations make for a better first setup.'
    ],
    [
      'When buying a SCUM cheat product with visual features, start with the resolution and display scale you already use. Those details affect how useful a feature will feel.',
      'Product screenshots are a starting point, not a buying decision. Check whether the live listing explains player names, distances, item labels, or other display choices in plain language.',
      'Buy the features you can picture using in a normal session. A long list is less valuable than a product whose core visual options make sense on your screen.',
      'It also helps to compare access options after you have settled on feature scope. There is no reason to choose a longer plan for tools you do not expect to use.',
      'If a product detail is unclear, ask about that one detail before paying. A focused question gets a focused answer.'
    ],
    [
      'A buyer looking at SCUM aim tools should read the exact controls offered rather than assume another game uses the same terms. Start with the basic options listed on the product page.',
      'Think about key choices, field-of-view controls, smoothing, and target options as separate product details. You may only care about a small part of that list.',
      'A sensible purchase starts with the controls you understand. You can set up a simple profile later instead of trying to copy someone else’s preferences.',
      'Compare the current listing with your PC requirements and your preferred input setup before choosing an access option.',
      'For a buying question, include the product name and the control you are considering. Support can then explain the listed scope clearly.'
    ],
    [
      'Before buying SCUM Cheats, compare the published Windows requirements with your own PC. Check the operating system and the security settings named on the live listing.',
      'If Cloud DMA appears in the requirements, treat it as part of the purchase decision rather than an afterthought. Confirm whether it applies to the product you want.',
      'Read the product name, access period, and feature scope together. That gives you a complete picture of what you are ordering.',
      'Keep account details and order information private. Use the official support route when a question depends on your own purchase.',
      'A short pre-purchase checklist takes only a few minutes and is far more useful than relying on old product clips.'
    ],
    [
      'The best question before buying SCUM Cheats is specific: ask whether the current product includes the visual, aim, or utility feature you intend to use.',
      'It helps to mention your Windows version or display setup only when it affects the question. This keeps the answer about the product instead of turning into a vague discussion.',
      'Read the full listing first, then ask about the one item that remains unclear. Buyers get better answers when the product name and feature label are included.',
      'Do not share order numbers, login information, or payment details in a public thread. Those belong with official support only.',
      'Once you have the answer, compare the access choices on the live page and buy the option that fits how often you expect to play.'
    ],
    [
      'A new PC, monitor, or Windows installation is a good reason to review SCUM product requirements before buying again. Hardware changes can alter what fits your setup.',
      'Check the Windows version, resolution, and any named security settings against the current listing. Do not rely on what worked on an older machine.',
      'If the product lists Cloud DMA, confirm that detail before choosing the access period. It is easier to make the full plan before checkout.',
      'Use the product page to compare features as well as requirements. A new display may change which visual options are worth paying for.',
      'Treat the purchase as a fresh decision based on the PC you use now, not a copy of an old configuration.'
    ],
    [
      'Start with the live SCUM product page and mark the features you really want: player information, loot details, vehicle options, aim tools, or saved configurations.',
      'Then compare the published Windows requirements with your PC. The clear match matters more than a feature list copied from an old video.',
      'Check whether Cloud DMA is listed for the product you are considering and include it in your plan if it applies.',
      'Compare the current monthly and lifetime access prices only after feature scope and requirements make sense for you.',
      'Keep the order email after checkout and use the official support path for delivery or account-specific questions.'
    ],
  ];
  let thread = 0;
  forum = forum.replace(/body: \[\n[\s\S]*?\n    \],\n    comments:/g, () => {
    const body = forumBodies[thread++] ?? forumBodies[forumBodies.length - 1];
    return `body: [\n${body.map((line) => `      ${JSON.stringify(line)},`).join('\n')}\n    ],\n    comments:`;
  });
  if (thread !== forumBodies.length) throw new Error(`Expected ${forumBodies.length} forum threads, found ${thread}`);
  const forumTitles = [
    'Which SCUM ESP features should I compare before buying?',
    'How do I choose SCUM visual features for my monitor before purchase?',
    'What SCUM aim-tool details should I check before I buy?',
    'What should I check before buying SCUM Cheats for my PC?',
    'What product details should I ask about before buying SCUM Cheats?',
    'Which SCUM cheat product details matter after changing my PC?',
    'What should I verify on the product page before buying SCUM Cheats?',
  ];
  let titleIndex = 0;
  forum = forum.replace(/title: '[^']*',\n    upvotes:/g, () => `title: '${forumTitles[titleIndex++]}',\n    upvotes:`);
  if (titleIndex !== forumTitles.length) throw new Error(`Expected ${forumTitles.length} forum titles, found ${titleIndex}`);
  forum = forum.replace(/radar/gi, 'map awareness').replace(/anti-cheat/gi, 'game protection').replace(/\bban(?:ned|s)?\b/gi, 'account restriction');
  forum = forum.replace(/What information helps when loader setup does not behave as expected\?/g, 'What should I check before buying SCUM Cheats for my PC?');
  forum = forum.replace(/How do I share a clear configuration question with the SCUM community\?/g, 'What product details should I ask about before buying SCUM Cheats?');
  forum = forum.replace(/After a PC or display change, what should I re-check for SCUM tools\?/g, 'Which SCUM cheat product details matter after changing my PC?');
  fs.writeFileSync(forumFile, forum);
}

rewriteBlogs();
