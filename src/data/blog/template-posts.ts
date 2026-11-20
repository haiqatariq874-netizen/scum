import type { BlogBlock, BlogPostFull } from './types';

const BUY = 'https://zadeyo.com/go/ZOBIA?to=%2Fproducts%2Fthe-isle-novaxware';
type Plan = { slug: string; title: string; seo: string; desc: string; keyword: string; focus: string; stages: string[] };

const plans: Plan[] = [
  ['best-cheats','The Isle EVRIMA Tools: A Practical Feature Comparison','The Isle EVRIMA Tool Guide: Features and Requirements','Compare The Isle EVRIMA visual, HUD, and configuration options with a clear requirements checklist.','The Isle EVRIMA tools','feature comparison',['Confirm the EVRIMA scope','Compare visual categories','Review HUD utilities','Check technical requirements','Plan configuration choices','Make a final checklist']],
  ['aimbot','The Isle Aim Assistance: What to Check Before You Choose','The Isle Aim Assistance Guide: Controls and Setup Checks','Assess aim-related controls and match a configuration to your EVRIMA setup.','The Isle aim assistance','control evaluation',['Define the control question','Keep visual context separate','Use a repeatable scene','Review display choices','Save a baseline profile','Record changes clearly']],
  ['esp','The Isle ESP Guide for EVRIMA: Reading Visual Options','The Isle ESP Guide: Player, NPC, and World Visuals','Understand player, NPC, animal, resource, and status visual options for The Isle EVRIMA.','The Isle ESP','visual-information review',['Map the visual categories','Read labels and distance','Use status information','Set a visual range','Reduce screen clutter','Save a readable profile']],
  ['config','The Isle Configuration Guide: Build a Clear EVRIMA Profile','The Isle Config Guide: Clear Visual and HUD Profiles','Build a clear, repeatable The Isle EVRIMA configuration around the options you use.','The Isle config','configuration planning',['Create a clean baseline','Name profiles by purpose','Choose readable colours','Assign deliberate keys','Change one group at a time','Keep update notes']],
  ['performance','The Isle Performance Checklist for Overlay and HUD Setup','The Isle Performance Guide: Display and HUD Checklist','Use a methodical checklist for display, resolution, FPS, and overlay readability in The Isle EVRIMA.','The Isle performance settings','display and performance checks',['Establish an FPS baseline','Confirm the resolution','Avoid visual density','Compare different scenes','Check key conflicts','Retest after changes']],
  ['buying','How to Buy The Isle EVRIMA Tools: A Buyer Checklist','Buy The Isle EVRIMA Tools: Requirements Checklist','A purchase checklist covering scope, requirements, access duration, and support information.','buy The Isle EVRIMA tools','buyer checklist',['Confirm the game branch','Read every listed feature','Check Windows prerequisites','Review access terms','Keep order details','Use the official path']],
  ['safety','The Isle Tool Setup: Responsible Account and PC Preparation','The Isle Setup Guide: Account and PC Preparation','Prepare your Windows installation, account details, and support notes before configuration.','The Isle tool setup','responsible preparation',['Use supported Windows','Confirm security settings','Protect account details','Read current guidance','Document issues clearly','Avoid conflicting changes']],
  ['features','The Isle EVRIMA Features Guide: Visual, HUD, and Utility Options','The Isle EVRIMA Features: Visual and HUD Options','A detailed guide to The Isle EVRIMA player, NPC, animal, resource, HUD, and utility options.','The Isle EVRIMA features','feature catalogue',['Review player visuals','Review NPC and animal visuals','Review world resources','Read status indicators','Review HUD utilities','Choose personal preferences']],
  ['access','The Isle EVRIMA Access Guide: From Checkout to First Review','The Isle Access Guide: Checkout and First Setup','Know what to check from the purchase path through a first The Isle EVRIMA configuration review.','The Isle EVRIMA access','access journey',['Use the supplied purchase path','Read product details','Confirm machine readiness','Open current guidance','Start with a small profile','Prepare support notes']],
  ['skins','The Isle Visual Customisation Guide: Colour, Labels, and Clarity','The Isle Visual Customisation: Colours, Labels, and HUD','Configure colours, labels, distance text, and custom HUD choices for a clearer EVRIMA display.','The Isle visual customization','visual customization',['Choose contrast first','Make labels useful','Use distance consistently','Separate resource colours','Keep status text compact','Review display scale']],
  ['external','The Isle External Display Guide: Keep Your EVRIMA HUD Readable','The Isle External Overlay Guide: Readable HUD Planning','Plan a readable external display profile with labels, ranges, colours, and clear hotkeys.','The Isle external overlay','external display planning',['Understand display boundaries','Prioritise information','Limit visual ranges','Choose predictable hotkeys','Check your monitor','Return to known settings']],
  ['automation','The Isle Workflow Guide: Repeatable Checks Without Guesswork','The Isle Workflow Guide: Repeatable Setup Checks','Create a repeatable workflow for The Isle EVRIMA settings, checks, and configuration updates.','The Isle settings workflow','repeatable workflow',['Use a pre-session list','Change settings in batches','Verify the active profile','Record a baseline','Review after updates','Escalate clear evidence']],
  ['dma','The Isle Cloud DMA Requirements: A Preparation Checklist','The Isle Cloud DMA Guide: Requirements Checklist','Review stated Cloud DMA, Windows security, and hardware-preparation requirements for The Isle EVRIMA.','The Isle Cloud DMA requirements','technical preparation',['Read the Cloud DMA requirement','Confirm HVCI','Confirm Core Isolation','Confirm TPM and Secure Boot','Check Windows support','Ask focused questions']],
  ['recoil','The Isle Combat Display Guide: Clear Inputs and Visual Context','The Isle Combat Display Guide: Inputs and Visual Context','Organise combat-display choices around clear information and manageable key assignments.','The Isle combat display settings','combat display clarity',['Start with the game view','Add useful indicators','Pair direction and distance','Preserve a clean crosshair','Keep a reset key','Review under pressure']],
  ['windows','The Isle Windows Setup Checklist: Requirements Before Configuration','The Isle Windows Setup: HVCI, TPM, Secure Boot Checklist','Use a Windows preparation checklist before configuring a The Isle EVRIMA Cloud DMA product.','The Isle Windows setup','Windows preparation',['Confirm Windows 10 or 11','Open security panels','Verify HVCI','Verify Core Isolation','Verify TPM and Secure Boot','Document system state']],
  ['radar','The Isle Radar and Direction Guide: Plan a Clean Information View','The Isle Radar Guide: Direction and Information Planning','Plan a clear view using direction, distance, species, resource, and screen-space choices.','The Isle radar guide','directional awareness',['Choose on-screen information','Pair direction and distance','Use species deliberately','Separate resource information','Tune maximum distance','Review in a familiar area']],
].map((entry) => {
  const [slug, title, seo, desc, keyword, focus, stages] = entry as [string, string, string, string, string, string, string[]];
  return { slug, title, seo, desc, keyword, focus, stages };
});

function blogWordCount(body: BlogBlock[]): number {
  return body.reduce((sum, block) => {
    const text =
      'text' in block
        ? block.text
        : block.type === 'ul'
          ? block.items.join(' ')
          : block.type === 'table'
            ? [block.headers, ...block.rows].flat().join(' ')
            : '';
    return sum + text.replace(/\[([^\]]+)\]\([^)]+\)/g, '$1').split(/\s+/).filter(Boolean).length;
  }, 0);
}

function blogReadTime(body: BlogBlock[]): string {
  return `${Math.ceil(blogWordCount(body) / 200)} min read`;
}

function makeBody(p: Plan): BlogBlock[] {
  const body: BlogBlock[] = [
    { type: 'p', text: `This ${p.keyword} guide answers a practical ${p.focus} question: how do you assess what is listed without filling gaps with assumptions? The Isle is a multiplayer dinosaur survival game with a changing, open-world environment, so readable information and a repeatable setup matter. The Isle product on IsleHacks is listed for EVRIMA only. Its published options include player, NPC, animal, corpse, gore, fruit, and water visual information; labels for name, distance, health, stamina, growth, species, direction, and visibility; plus crosshair, Fullbright, FPS, resolution, time, colour, and key controls. This guide discusses only those published categories.` },
    { type: 'h2', text: `How to approach ${p.keyword}` },
    { type: 'p', text: `Begin with a written objective. Decide what you need to make clearer in your normal session, note your current resolution and display scale, and avoid switching several unrelated settings at once. A useful configuration has a reason for every label. A crowded configuration may present more words, but it can be harder to inspect, harder to reproduce, and harder to describe when you need help. Starting with a small profile provides a reliable reference point.` },
  ];
  for (const [i, stage] of p.stages.entries()) {
    body.push({ type: 'h2', text: stage });
    body.push({ type: 'p', text: `${stage} is step ${i + 1} in a careful ${p.focus} process. Check the current product page before using any terminology from an old clip, forum post, or another game. The listing distinguishes player, NPC, animal, and world entries; those categories answer different questions. Consider which item you want to identify, whether its distance or status is useful, and how much screen space the result occupies. Keeping that purpose explicit helps you select a setting because it is relevant rather than because it happens to be available.` });
    body.push({ type: 'p', text: `Use a familiar area and your usual monitor settings when you review this part of the profile. Turn on one information group, observe it, then decide whether it improves clarity. Labels such as name, distance, health, stamina, growth, species, player direction, and visible check should be read as individual data points, not as an instruction to enable everything. Colour choices and maximum distance also affect readability. If text overlaps, blends into the environment, or makes the game view harder to read, reduce the profile and check again.` });
    body.push({ type: 'p', text: `Record the change in simple language: what you enabled, which key you assigned, what resolution you used, and what you expected to see. This turns a vague configuration into a repeatable one. It also makes support questions much easier to frame if something differs from the published guidance. Save the profile after a successful check. After a game or Windows update, revisit the same short list instead of rebuilding every setting from memory. That is the most dependable way to maintain a ${p.focus} workflow.` });
  }
  body.push({ type: 'h2', text: 'Requirements, access, and a considered next step' });
  body.push({ type: 'p', text: `Technical preparation is part of an honest ${p.keyword} decision. The product page lists Windows 10 and Windows 11 support, with HVCI, Core Isolation, TPM, and Secure Boot enabled. It also lists Cloud DMA as required for full functionality on supported builds. Confirm these items before you purchase. Do not infer support for a different operating system, hardware arrangement, or game branch when it is not listed. If a requirement is unclear, ask a focused question using the exact setting and system state rather than relying on a broad description.` });
  body.push({ type: 'p', text: `When your checklist is complete, compare it with the live product listing and decide whether the published scope matches your needs. Review access terms at checkout, keep your order details private, and retain concise notes about the Windows and configuration checks you performed. This article is informational and does not promise outcomes, performance, or behaviour beyond the documented product details. Use the official purchase path for the current feature list and requirements.` });
  body.push({ type: 'cta', title: 'Review The Isle EVRIMA product details', text: 'Check the live feature list and requirements before making a purchase decision.', href: BUY });
  return body;
}

export const templateBlogPosts: BlogPostFull[] = plans.map((p, i) => {
  const body = makeBody(p);
  return {
    slug: p.slug,
    featured: i === 0,
    type: i === 0 ? 'pillar' : 'cluster',
    parentPillar: i ? 'best-cheats' : undefined,
    tag: i % 3 === 0 ? 'Guides' : 'Setup',
    title: p.title,
    seoTitle: p.seo,
    desc: p.desc,
    focus: p.focus,
    intro: p.desc,
    image: '/images/placeholders/card.svg',
    date: 'Nov 20, 2026',
    readTime: blogReadTime(body),
    relatedKeywords: [p.keyword, `The Isle EVRIMA ${p.focus}`],
    author: 'IsleHacks Editorial',
    modifiedDate: '2026-11-20',
    editorialRevision: 'islehacks-the-isle-evrima',
    body,
  };
});
