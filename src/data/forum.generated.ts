/** Editorial forum discussions for The Isle EVRIMA. */
export const forumPosts = [
  {
    "slug": "overlay-questions", category: 'Visual setup', categoryTone: 'purple', title: 'Which visual labels should I enable first for The Isle EVRIMA?', upvotes: 18,
    excerpt: 'A practical way to start with player, NPC, animal, and world visual categories without creating a crowded display.', author: 'IsleHacks Editorial', age: 'Updated recently', commentsCount: 3, flair: 'Setup guide', sourceTitle: 'The Isle visual options', sourcePath: '/blog/esp/',
    body: ['Begin with one question: what do you need to identify more clearly? The listed visual groups cover players, NPCs, animals, corpses, gore, fruit, and water. They are separate categories, so there is no need to turn every label on at once.', 'A small starting profile is easier to judge. Try one category, then decide whether its name, distance, health, stamina, growth, species, direction, or visibility label improves your usual view. If it does not, leave it off.', 'Maximum distance and colour choices affect readability as much as the category itself. Test settings at your normal resolution in a familiar area. A profile that remains easy to scan is more useful than one that displays every possible detail.', 'Save a working profile before experimenting further. If you later need assistance, include the game branch, display mode, resolution, and the exact visual group you changed. Those details make a support question specific.', 'For a fuller feature overview, compare the current product listing with the visual setup guide. Use the current page as the source of truth for the available options.'],
    comments: [
      { author: '@fern_path', age: '2 days ago', score: 6, body: 'Starting with names and distance only made it much easier to see what I actually needed.' },
      { author: '@river_delta', age: '1 day ago', score: 4, body: 'I also keep world resources separate from player information so the display stays readable.' },
      { author: 'IsleHacks Editorial', age: 'Today', score: 3, body: 'That is a sensible approach. Add one category at a time and keep the profile you can reproduce.' },
    ],
  },
  {
    "slug": "fov-questions", category: 'Display setup', categoryTone: 'blue', title: 'How should I review field of view and screen-space settings?', upvotes: 12,
    excerpt: 'Use resolution, display scale, and a familiar test location to judge whether an on-screen profile remains readable.', author: 'IsleHacks Editorial', age: 'Updated recently', commentsCount: 3, flair: 'Display guide', sourceTitle: 'Performance and display guide', sourcePath: '/blog/performance/',
    body: ['Field of view, resolution, monitor size, and UI scale all change how much room labels have on screen. Start with the game view you normally use and write down the resolution before changing a profile.', 'Do not judge a display choice from a single still image. Check it in a familiar location, at a normal viewing distance, and in more than one lighting condition. Names, distances, and direction indicators should be readable without covering useful game space.', 'The product lists FPS and resolution display options. These can help document the environment when you are comparing profiles or describing a visual issue. They do not replace the game’s own graphics and display settings.', 'If you adjust a setting, change only one group at a time. A saved baseline gives you a quick route back when a new combination is less clear than expected.', 'For an accurate list of available controls, review the current product page before basing a setup decision on older images or community descriptions.'],
    comments: [
      { author: '@wide_screen', age: '3 days ago', score: 5, body: 'Checking at my actual resolution was the useful part. A profile that looked fine in a clip was too dense on my screen.' },
      { author: '@misty_marsh', age: '2 days ago', score: 3, body: 'I keep the FPS and resolution indicators on only while comparing profiles.' },
      { author: 'IsleHacks Editorial', age: 'Today', score: 2, body: 'That keeps a review focused and gives you helpful context if you need support.' },
    ],
  },
  {
    "slug": "aimbot-delay", category: 'Controls', categoryTone: 'orange', title: 'How can I evaluate aim-related controls without changing everything at once?', upvotes: 9,
    excerpt: 'A repeatable process for reviewing input-related settings alongside clear visual context.', author: 'IsleHacks Editorial', age: 'Updated recently', commentsCount: 3, flair: 'Controls guide', sourceTitle: 'Control evaluation guide', sourcePath: '/blog/aimbot/',
    body: ['When reviewing aim-related controls, keep the scope narrow. Start from your saved visual profile and change one control group at a time, rather than trying to assess every setting in the same session.', 'Use a familiar location and the same display settings for each comparison. Clear names, distance, species, and direction information can provide context while you judge whether a control arrangement is understandable.', 'Write down the key assignment and the single change you made. If the result is not what you expected, restore the previous profile first; changing several settings at once makes it difficult to identify the source of a difference.', 'The product page should be checked for the current list of options. Do not assume that wording from another title, older clip, or unrelated utility applies to The Isle EVRIMA.', 'A concise support request should include the game branch, Windows version, resolution, active profile, and the exact control you are asking about.'],
    comments: [
      { author: '@slow_turn', age: '4 days ago', score: 4, body: 'One-change testing was much easier than trying to tune the whole profile at once.' },
      { author: '@stone_cliff', age: '2 days ago', score: 3, body: 'I keep a note of my key assignments so I can return to the version I preferred.' },
      { author: 'IsleHacks Editorial', age: 'Today', score: 2, body: 'A documented baseline is the quickest way to make comparisons useful.' },
    ],
  },
  {
    "slug": "launch-errors", category: 'Setup', categoryTone: 'green', title: 'What information helps when setup does not behave as expected?', upvotes: 15,
    excerpt: 'Collect the current game branch, Windows details, security settings, and exact behaviour before contacting support.', author: 'IsleHacks Editorial', age: 'Updated recently', commentsCount: 3, flair: 'Troubleshooting', sourceTitle: 'Windows setup checklist', sourcePath: '/blog/windows/',
    body: ['Start with the published prerequisites. The current product page lists Windows 10 or 11, HVCI, Core Isolation, TPM, Secure Boot, and Cloud DMA for full functionality on supported builds. Confirm each item against your own PC before changing unrelated settings.', 'Describe what happens in order: what you opened, what you expected, what appeared instead, and whether the behaviour repeats. Include the game branch, Windows version, display mode, and any message exactly as shown.', 'Avoid collecting private credentials, order keys, or other sensitive information in a public forum post. Use the designated support channel for account-specific questions.', 'A screenshot or short description can be useful only when it shows the relevant issue without exposing personal information. Do not edit or combine evidence; a simple, current example is usually clearest.', 'After an update, revisit the same requirements checklist before making broad changes. That keeps troubleshooting focused on documented conditions.'],
    comments: [
      { author: '@clear_steps', age: '3 days ago', score: 7, body: 'Including my Windows version and the exact message helped keep my question focused.' },
      { author: '@night_river', age: 'Yesterday', score: 4, body: 'The reminder not to post order details publicly is important.' },
      { author: 'IsleHacks Editorial', age: 'Today', score: 2, body: 'Please keep account-specific information within the official support channel.' },
    ],
  },
  {
    "slug": "stream-proof", category: 'Community', categoryTone: 'purple', title: 'How do I share a clear configuration question with the community?', upvotes: 11,
    excerpt: 'A concise format for discussing a visible setup issue without sharing private account or order details.', author: 'IsleHacks Editorial', age: 'Updated recently', commentsCount: 3, flair: 'Community guide', sourceTitle: 'Configuration guide', sourcePath: '/blog/config/',
    body: ['A useful community question explains the visible issue, not a conclusion. State the game branch, resolution, display mode, visual category, and what you expected the profile to show.', 'If you attach an image, crop out account names, order details, and private messages. An unedited example of the affected display area is more helpful than a heavily annotated image.', 'Keep the question about configuration, readability, or documented requirements. Community replies can help you compare a profile, but the current product page remains the reference for feature scope.', 'Use neutral descriptions such as “labels overlap at this scale” or “I cannot identify which profile is active.” They give others something concrete to respond to without asking them to guess.', 'When a reply solves the issue, post the final setting change in the thread. That turns an individual question into a useful reference for the next reader.'],
    comments: [
      { author: '@clean_capture', age: '2 days ago', score: 5, body: 'Listing my resolution and which label group I changed got a much clearer answer.' },
      { author: '@fog_line', age: 'Yesterday', score: 3, body: 'I prefer describing the issue first instead of posting every setting at once.' },
      { author: 'IsleHacks Editorial', age: 'Today', score: 2, body: 'Exactly. A narrow, reproducible question is easier for everyone to discuss.' },
    ],
  },
  {
    "slug": "hardware-change", category: 'Requirements', categoryTone: 'blue', title: 'What should I review after changing Windows or PC hardware?', upvotes: 14,
    excerpt: 'Revisit supported Windows, HVCI, Core Isolation, TPM, Secure Boot, and Cloud DMA requirements after a system change.', author: 'IsleHacks Editorial', age: 'Updated recently', commentsCount: 3, flair: 'Requirements guide', sourceTitle: 'Cloud DMA requirements', sourcePath: '/blog/dma/',
    body: ['A hardware or Windows change is a good reason to repeat the published prerequisites from the beginning. The listing identifies Windows 10 and 11, HVCI, Core Isolation, TPM, Secure Boot, and Cloud DMA as the relevant checks for supported builds.', 'Do not assume an old configuration transfers unchanged to a new system. Record the Windows edition, current security setting status, display setup, and game branch before you compare behaviour.', 'Use the same saved profile as a starting point, then confirm one element at a time. This avoids mixing a system change with several unrelated display adjustments.', 'For account-specific access questions, use the official support channel and provide only the information requested there. Never post order records or private credentials in a public thread.', 'The product listing is the place to re-check current requirements. If a system detail is not listed, ask a focused support question rather than treating it as confirmed.'],
    comments: [
      { author: '@fresh_build', age: '5 days ago', score: 6, body: 'Repeating the security checks after my Windows change was a useful reminder.' },
      { author: '@new_monitor', age: '2 days ago', score: 4, body: 'I also had to revisit my display scale after switching monitors.' },
      { author: 'IsleHacks Editorial', age: 'Today', score: 3, body: 'Hardware and display changes are best handled as separate, documented checks.' },
    ],
  },
  {
    "slug": "requirements-check", category: 'Requirements', categoryTone: 'orange', title: 'The Isle EVRIMA requirements checklist before configuration', upvotes: 21,
    excerpt: 'Confirm your game branch, Windows version, security settings, and Cloud DMA requirement before you begin.', author: 'IsleHacks Editorial', age: 'Updated recently', commentsCount: 3, flair: 'Start here', sourceTitle: 'Windows setup checklist', sourcePath: '/blog/windows/',
    body: ['The product is listed for The Isle EVRIMA. Confirm that branch first, then check that your PC uses Windows 10 or Windows 11 before you move to the security settings.', 'The published requirement list includes HVCI, Core Isolation, TPM, and Secure Boot enabled. Check each setting directly in Windows rather than relying on an older system note or another PC’s configuration.', 'Cloud DMA is listed as required for full functionality on supported builds. Review that requirement before ordering so your setup decision is based on the current scope.', 'Keep a simple record of your checks: Windows version, the status of each required setting, game branch, and display mode. It is useful when comparing a profile or asking a support question.', 'If a prerequisite is unclear, ask about that precise item through the official support route. Do not guess at unsupported combinations or treat a general forum answer as a replacement for current product documentation.'],
    comments: [
      { author: '@checklist_first', age: '3 days ago', score: 8, body: 'Having the prerequisites in one place helped me check my PC before changing any profile settings.' },
      { author: '@system_panel', age: 'Yesterday', score: 4, body: 'I wrote down each security setting so I could answer a support question accurately.' },
      { author: 'IsleHacks Editorial', age: 'Today', score: 3, body: 'That is the right approach: confirm each documented requirement on the actual system you use.' },
    ],
  },
] as const;
