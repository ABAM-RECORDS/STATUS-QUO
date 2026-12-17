/**
 * STATUS QUO. — Charlie | Brisbane, Australia
 * Writer, Journalist & Media Personality | Creative Business Development
 * Interactive Scripts: Black/White Dual Theme, Video Portfolio, Lightbox & Substack Articles
 */

document.addEventListener('DOMContentLoaded', () => {

  /* ==========================================================================
     1. PORTFOLIO DATA (Live Event Video Productions - Clean / No Captions)
     ========================================================================== */
  const portfolioData = [
    {
      id: 'yt-01',
      youtubeId: 'aqnHk99bU10',
      title: 'Music Video — HEX TASTE (Feat Gordz1)',
      tag: 'MUSIC VIDEO',
      isShort: false,
      thumb: 'https://img.youtube.com/vi/aqnHk99bU10/hqdefault.jpg',
      url: 'https://youtu.be/aqnHk99bU10'
    },
    {
      id: 'yt-02',
      youtubeId: 'xtyk7kYZnIc',
      title: 'LNC ROULETTE #1 Promo Video',
      tag: 'PROMO // PRODUCTION',
      isShort: false,
      thumb: 'https://img.youtube.com/vi/xtyk7kYZnIc/hqdefault.jpg',
      url: 'https://youtu.be/xtyk7kYZnIc'
    },
    {
      id: 'yt-03',
      youtubeId: '2T-4M01uAg4',
      title: 'Dani Enli Interview',
      tag: 'INTERVIEW // SHORTS',
      isShort: true,
      thumb: 'https://img.youtube.com/vi/2T-4M01uAg4/hqdefault.jpg',
      url: 'https://youtube.com/shorts/2T-4M01uAg4'
    },
    {
      id: 'yt-04',
      youtubeId: 'qwd63Jl4sDI',
      title: '4orttune Interview 2025',
      tag: 'INTERVIEW // SHORTS',
      isShort: true,
      thumb: 'https://img.youtube.com/vi/qwd63Jl4sDI/hqdefault.jpg',
      url: 'https://youtube.com/shorts/qwd63Jl4sDI'
    },
    {
      id: 'yt-05',
      youtubeId: '3hEzxi0jeSU',
      title: 'Cult Shotta Interview 2025',
      tag: 'INTERVIEW // SHORTS',
      isShort: true,
      thumb: 'https://img.youtube.com/vi/3hEzxi0jeSU/hqdefault.jpg',
      url: 'https://youtube.com/shorts/3hEzxi0jeSU'
    },
    {
      id: 'yt-06',
      youtubeId: '4VwbKWQOwg8',
      title: 'Living room callout promo',
      tag: 'PROMO // SHORTS',
      isShort: true,
      thumb: 'https://img.youtube.com/vi/4VwbKWQOwg8/hqdefault.jpg',
      url: 'https://youtube.com/shorts/4VwbKWQOwg8'
    },
    {
      id: 'yt-07',
      youtubeId: 'c1pEN37aM_0',
      title: 'Fokelore interview',
      tag: 'INTERVIEW // SHORTS',
      isShort: true,
      thumb: 'https://img.youtube.com/vi/c1pEN37aM_0/hqdefault.jpg',
      url: 'https://youtube.com/shorts/c1pEN37aM_0'
    },
    {
      id: 'yt-08',
      youtubeId: 'YHPG4uMQc18',
      title: 'Jonny Chopps Interview',
      tag: 'INTERVIEW // SHORTS',
      isShort: true,
      thumb: 'https://img.youtube.com/vi/YHPG4uMQc18/hqdefault.jpg',
      url: 'https://youtube.com/shorts/YHPG4uMQc18'
    }
  ];

  /* ==========================================================================
     2. BLOG / DISPATCHES DATA (From cheerscharlie.substack.com)
     ========================================================================== */
  const blogPostsData = [
    {
      id: 'unbridled-bromance',
      title: 'Unbridled Bromance.',
      date: 'DEC 15, 2026',
      readTime: '12 MIN READ',
      link: 'https://cheerscharlie.substack.com/p/unbridled-bromance?r=4oo0ok',
      excerpt: 'An interview with Rap Collective FILLDAPARTY.',
      tag: 'JOURNALISM // MUSIC',
      image: './unbridled-bromance.jpg',
      paywalled: false
    },
    {
      id: 'what-the-fuck-is-aus-udg',
      title: 'What the fuck is “Aus-UDG”',
      date: 'DEC 02, 2026',
      readTime: '3 MIN READ',
      link: 'https://cheerscharlie.substack.com/p/what-the-fuck-is-aus-udg',
      excerpt: 'Tying up loose ends.',
      tag: 'JOURNALISM // MUSIC',
      image: './what-the-fuck-is-aus-udg.jpg',
      paywalled: false
    },
    {
      id: 'post-00',
      title: "Brisbane's Freshest Boy-Band.",
      date: 'NOV 27, 2026',
      readTime: '12 MIN READ',
      link: 'https://cheerscharlie.substack.com/p/brisbanes-freshest-boy-band?r=4oo0ok',
      excerpt: 'An interview with an Aus UDG group.',
      tag: 'JOURNALISM // MUSIC',
      image: './brisbanes-freshest-boy-band.jpg',
      paywalled: false
    },
    {
      id: 'post-01',
      title: 'Came From The Crumb.',
      date: 'NOV 20, 2026',
      readTime: '5 MIN READ',
      link: 'https://cheerscharlie.substack.com/p/came-from-the-crumb',
      excerpt: 'An interview with Arry, an Australian rapper.',
      tag: 'JOURNALISM // MUSIC',
      image: './came-from-the-crumb.jpg',
      paywalled: false
    },
    {
      id: 'post-02',
      title: 'The Price Of Invulnerability.',
      date: 'JUL 23, 2026',
      readTime: '6 MIN READ',
      link: 'https://cheerscharlie.substack.com/p/the-price-of-invulnerability',
      excerpt: 'Invulnerable, but at what cost?',
      tag: 'PHILOSOPHY',
      paywalled: true
    },
    {
      id: 'post-03',
      title: 'Nobody Dances Anymore.',
      date: 'MAY 24, 2026',
      readTime: '3 MIN READ',
      link: 'https://cheerscharlie.substack.com/p/nobody-dances-anymore',
      excerpt: 'Matching your own freak, creating your own world (short and sweet).',
      tag: 'NIGHTLIFE // ESSAY',
      paywalled: true
    },
    {
      id: 'post-04',
      title: 'A Handjob’s A Blowjob, If You Use Enough Lube.',
      date: 'MAR 05, 2026',
      readTime: '5 MIN READ',
      link: 'https://cheerscharlie.substack.com/p/a-handjobs-a-blowjob-if-you-use-enough?r=4oo0ok',
      excerpt: 'My most self-indulgent dumpster fire yet - 3 tips for rationalising this shit show. (self-help???)',
      tag: 'SATIRE // LIFE-STYLE',
      image: './handjob-blowjob.png',
      paywalled: true
    },
    {
      id: 'post-05',
      title: 'The Lost Art Of Surfing The Web.',
      date: 'DEC 05, 2025',
      readTime: '7 MIN READ',
      link: 'https://cheerscharlie.substack.com/p/the-lost-art-of-surfing-the-web-why',
      excerpt: 'Three ways the internet has evolved.',
      tag: 'INTERNET CULTURE',
      paywalled: true
    }
  ];

  /* ==========================================================================
     3. THEME TOGGLE: BLACK MODE <-> WHITE MODE
     ========================================================================== */
  const themeToggleBtn = document.getElementById('theme-toggle');
  const htmlEl = document.documentElement;
  const STORAGE_KEY = 'statusquo_theme';

  function initTheme() {
    const savedTheme = localStorage.getItem(STORAGE_KEY);
    if (savedTheme) {
      setTheme(savedTheme);
    } else {
      setTheme('dark');
    }
  }

  function setTheme(theme) {
    htmlEl.setAttribute('data-theme', theme);
    localStorage.setItem(STORAGE_KEY, theme);
  }

  function toggleTheme() {
    const current = htmlEl.getAttribute('data-theme') || 'dark';
    const next = current === 'dark' ? 'light' : 'dark';
    setTheme(next);
  }

  if (themeToggleBtn) {
    themeToggleBtn.addEventListener('click', toggleTheme);
  }

  // Keyboard shortcut: Press 'T' or 't' to toggle theme
  window.addEventListener('keydown', (e) => {
    if (['INPUT', 'TEXTAREA'].includes(e.target.tagName)) return;
    if (e.key === 't' || e.key === 'T') {
      toggleTheme();
    }
  });

  initTheme();

  /* ==========================================================================
     4. RENDER VIDEO PORTFOLIO GRID (CLEAN - NO CAPTIONS)
     ========================================================================== */
  const portfolioGrid = document.getElementById('portfolio-grid');
  let currentFilteredItems = [...portfolioData];

  function renderPortfolio() {
    if (!portfolioGrid) return;
    portfolioGrid.innerHTML = '';
    currentFilteredItems = [...portfolioData];

    portfolioData.forEach((item, index) => {
      const card = document.createElement('article');
      card.className = 'portfolio-card clean-media-card';
      card.setAttribute('data-id', item.id);
      card.setAttribute('tabindex', '0');
      card.setAttribute('role', 'button');
      card.setAttribute('aria-label', `Play ${item.title}`);

      card.innerHTML = `
        <div class="card-media-wrapper yt-wrapper">
          <img src="${item.thumb}" alt="${item.title}" loading="lazy" class="yt-thumb-img">
          <span class="card-type-badge">${item.tag}</span>
          <div class="card-view-badge" title="Watch Video">▶</div>
        </div>
      `;

      // Trigger Lightbox
      card.addEventListener('click', () => {
        openLightbox(index);
      });
      card.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          openLightbox(index);
        }
      });

      portfolioGrid.appendChild(card);
    });
  }

  if (portfolioGrid) {
    renderPortfolio();
  }

  /* ==========================================================================
     5. LIGHTBOX MODAL (CLEAN - NO CAPTIONS)
     ========================================================================== */
  const lightbox = document.getElementById('lightbox');
  const lbStage = document.getElementById('lb-stage');
  const lbCategory = document.getElementById('lb-category');
  const lbDownload = document.getElementById('lb-download');
  const lbCloseBtn = document.getElementById('lb-close');
  const lbBackdrop = document.getElementById('lightbox-backdrop');
  const lbPrevBtn = document.getElementById('lb-prev');
  const lbNextBtn = document.getElementById('lb-next');

  let activeLightboxIndex = 0;

  function openLightbox(index) {
    if (!lightbox || !currentFilteredItems.length) return;
    activeLightboxIndex = (index >= 0 && index < currentFilteredItems.length) ? index : 0;
    updateLightboxContent();
    lightbox.classList.add('active');
    lightbox.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
  }

  function closeLightbox() {
    if (!lightbox) return;
    lightbox.classList.remove('active');
    lightbox.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
    if (lbStage) {
      lbStage.innerHTML = ''; // Instantly halts YouTube playback
    }
  }

  function updateLightboxContent() {
    const item = currentFilteredItems[activeLightboxIndex];
    if (!item) return;

    if (lbCategory) lbCategory.textContent = item.tag;
    if (lbDownload) {
      lbDownload.href = item.url;
      lbDownload.textContent = 'Watch on YouTube';
    }

    if (lbStage) {
      lbStage.innerHTML = '';
      const iframe = document.createElement('iframe');
      iframe.className = item.isShort ? 'yt-player-frame yt-shorts-frame' : 'yt-player-frame yt-video-frame';
      iframe.src = `https://www.youtube.com/embed/${item.youtubeId}?autoplay=1&rel=0&playsinline=1`;
      iframe.title = item.title;
      iframe.allow = 'accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share';
      iframe.referrerPolicy = 'strict-origin-when-cross-origin';
      iframe.allowFullscreen = true;
      lbStage.appendChild(iframe);
    }
  }

  // Fallback for local file:// preview where browsers strip Referer (causing YouTube Error 153)
  const heroVideoWrap = document.getElementById('landing-hero-video-wrap');
  if (heroVideoWrap && window.location.protocol === 'file:') {
    heroVideoWrap.innerHTML = `
      <a href="https://youtu.be/W0elCmlTeW4" target="_blank" rel="noopener noreferrer" class="landing-hero-video-fallback" aria-label="Watch Unbridled Bromance - An Interview with FillDaParty on YouTube">
        <img src="https://i.ytimg.com/vi/W0elCmlTeW4/maxresdefault.jpg" alt="Unbridled Bromance - An Interview with FillDaParty" onerror="this.src='https://i.ytimg.com/vi/W0elCmlTeW4/hqdefault.jpg'">
        <span class="landing-hero-play-btn">
          <svg width="28" height="28" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
            <path d="M8 5v14l11-7z"/>
          </svg>
          <span>Watch on YouTube</span>
        </span>
      </a>
    `;
  }

  function nextLightbox() {
    activeLightboxIndex = (activeLightboxIndex + 1) % currentFilteredItems.length;
    updateLightboxContent();
  }

  function prevLightbox() {
    activeLightboxIndex = (activeLightboxIndex - 1 + currentFilteredItems.length) % currentFilteredItems.length;
    updateLightboxContent();
  }

  if (lbCloseBtn) lbCloseBtn.addEventListener('click', closeLightbox);
  if (lbBackdrop) lbBackdrop.addEventListener('click', closeLightbox);
  if (lbNextBtn) lbNextBtn.addEventListener('click', nextLightbox);
  if (lbPrevBtn) lbPrevBtn.addEventListener('click', prevLightbox);

  window.addEventListener('keydown', (e) => {
    if (!lightbox || !lightbox.classList.contains('active')) return;
    if (e.key === 'Escape') closeLightbox();
    if (e.key === 'ArrowRight') nextLightbox();
    if (e.key === 'ArrowLeft') prevLightbox();
  });

  /* ==========================================================================
     6. RENDER SUBSTACK ARTICLES FEED & ON-SITE READER WITH PAYWALL CUTOFF
     ========================================================================== */
  const articlesFeed = document.getElementById('articles-feed');
  const feedView = document.getElementById('blog-feed-view');
  const readerView = document.getElementById('article-reader-view');
  const readerBackBtn = document.getElementById('reader-back-btn');
  const readerBackBottomBtn = document.getElementById('reader-back-bottom-btn');
  const readerTag = document.getElementById('reader-tag');
  const readerDate = document.getElementById('reader-date');
  const readerTitle = document.getElementById('reader-title');
  const readerSubtitle = document.getElementById('reader-subtitle');
  const readerReadTime = document.getElementById('reader-read-time');
  const readerBody = document.getElementById('reader-body');
  const readerSubstackLink = document.getElementById('reader-substack-link');
  const paywallBox = document.getElementById('paywall-cutoff-box');
  const paywallLinkBtn = document.getElementById('paywall-link-btn');
  const readerPaywallBadge = document.getElementById('reader-paywall-badge');

  // Load posts from posts-data.js, fallback to blogPostsData
  const activePosts = (typeof SUBSTACK_POSTS !== 'undefined' && Array.isArray(SUBSTACK_POSTS) && SUBSTACK_POSTS.length > 0)
    ? SUBSTACK_POSTS 
    : blogPostsData;

  let activeCategory = 'all';
  const categoryButtons = document.querySelectorAll('.category-filter-btn');

  function matchesCategory(post, category) {
    if (category === 'all') return true;
    const isMusic = String(post.tag || '').toUpperCase().includes('MUSIC');
    return category === 'music' ? isMusic : !isMusic;
  }

  categoryButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      const selected = btn.dataset.category;
      activeCategory = (activeCategory === selected) ? 'all' : selected;
      categoryButtons.forEach((b) => {
        const active = (b.dataset.category === activeCategory);
        b.classList.toggle('is-active', active);
        b.setAttribute('aria-pressed', active ? 'true' : 'false');
      });
      renderArticles();
    });
  });

  function renderArticles() {
    if (!articlesFeed) return;
    articlesFeed.innerHTML = '';

    const visiblePosts = activePosts
      .map((post, index) => ({ post, index }))
      .filter(({ post }) => !post.hidden && matchesCategory(post, activeCategory));

    const countEl = document.getElementById('article-count');
    if (countEl) {
      countEl.textContent = `${visiblePosts.length} ESSAYS`;
    }

    visiblePosts.forEach(({ post, index }, visibleIndex) => {
      const isPrimary = (visibleIndex === 0);
      const isPaywalled = Boolean(post.paywalled);
      const card = document.createElement('article');
      card.className = isPrimary ? 'article-card article-card-primary' : 'article-card';
      card.setAttribute('tabindex', '0');
      card.setAttribute('role', 'button');
      card.setAttribute('aria-label', `Read ${post.title}`);

      card.innerHTML = `
        ${post.image ? `
          <div class="article-card-image-wrap">
            <img src="${post.image}" alt="${post.title}" class="article-card-thumb" loading="lazy">
          </div>
        ` : ''}
        <div class="article-card-content">
          <div>
            <div class="article-meta">
              <div class="article-meta-tags">
                ${isPrimary ? '<span class="mono-tag primary-spotlight-pill">PRIMARY DISPATCH</span>' : ''}
                ${isPaywalled ? `
                  <span class="mono-tag paywall-pill" title="Paid Substack dispatch">
                    <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" aria-hidden="true">
                      <rect x="3" y="11" width="18" height="11" rx="2" ry="2"></rect>
                      <path d="M7 11V7a5 5 0 0 1 10 0v4"></path>
                    </svg>
                    <span>PAID</span>
                  </span>
                ` : ''}
                <span class="mono-tag">${post.tag}</span>
              </div>
              <span class="mono-tag">${post.date}</span>
            </div>
            <h3 class="article-title">${post.title}</h3>
            <p class="article-excerpt">${post.excerpt}</p>
          </div>
          <div class="article-footer">
            <span class="mono-tag">${post.readTime}</span>
            <div class="article-actions-row">
              <button class="btn-minimal ${isPrimary ? '' : 'sm'}" type="button">
                <span>${isPaywalled ? 'Read Preview' : 'Read Dispatch'}</span>
              </button>
              <a href="${post.link}" target="_blank" rel="noopener noreferrer" class="btn-ghost sm" title="Open on Substack" onclick="event.stopPropagation()">
                <span>Substack</span>
              </a>
            </div>
          </div>
        </div>
      `;

      // Open on-site article reader (full dispatch if free, up to paywall if paid)
      card.addEventListener('click', () => {
        openArticle(index);
      });

      card.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          openArticle(index);
        }
      });

      articlesFeed.appendChild(card);
    });
  }

  function openArticle(indexOrSlug) {
    if (!readerView || !feedView) return;

    let index = -1;
    if (typeof indexOrSlug === 'number') {
      index = indexOrSlug;
    } else if (typeof indexOrSlug === 'string') {
      const cleanSlug = indexOrSlug.replace(/^#/, '');
      index = activePosts.findIndex(p => p.id === cleanSlug);
    }

    if (index < 0 || index >= activePosts.length) return;

    const post = activePosts[index];
    const isPaywalled = Boolean(post.paywalled);

    // Populate Reader View
    if (readerTag) readerTag.textContent = post.tag;
    if (readerDate) readerDate.textContent = post.date;
    if (readerTitle) readerTitle.textContent = post.title;
    if (readerSubtitle) {
      readerSubtitle.textContent = post.excerpt || '';
      readerSubtitle.hidden = !post.excerpt;
    }
    if (readerReadTime) readerReadTime.textContent = post.readTime;
    if (readerSubstackLink) {
      if (post.link) {
        readerSubstackLink.href = post.link;
        readerSubstackLink.hidden = false;
      } else {
        readerSubstackLink.removeAttribute('href');
        readerSubstackLink.hidden = true;
      }
    }
    if (readerPaywallBadge) {
      readerPaywallBadge.hidden = !isPaywalled;
    }
    if (paywallBox) {
      paywallBox.hidden = !isPaywalled;
    }
    if (paywallLinkBtn) {
      paywallLinkBtn.href = post.link;
    }

    if (readerBody) {
      // Full article body (or up to paywall cutoff for paid posts)
      readerBody.innerHTML = post.body || `<p>${post.excerpt}</p>`;
    }

    // Switch view
    feedView.classList.add('hidden');
    readerView.classList.add('active');
    readerView.setAttribute('aria-hidden', 'false');

    // Update URL hash
    if (window.location.hash !== `#${post.id}`) {
      history.pushState(null, '', `#${post.id}`);
    }

    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  function closeArticle() {
    if (!readerView || !feedView) return;
    readerView.classList.remove('active');
    readerView.setAttribute('aria-hidden', 'true');
    feedView.classList.remove('hidden');

    if (window.location.hash) {
      history.pushState(null, '', window.location.pathname);
    }

    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  if (readerBackBtn) readerBackBtn.addEventListener('click', closeArticle);
  if (readerBackBottomBtn) readerBackBottomBtn.addEventListener('click', closeArticle);

  function checkHashRoute() {
    if (window.location.hash) {
      const slug = window.location.hash.replace(/^#/, '');
      const match = activePosts.find(p => p.id === slug);
      if (match) {
        openArticle(slug);
      }
    } else if (readerView && readerView.classList.contains('active')) {
      closeArticle();
    }
  }

  window.addEventListener('hashchange', checkHashRoute);

  if (articlesFeed) {
    renderArticles();
    checkHashRoute();
  }

  /* ==========================================================================
     7. PORTFOLIO REVEAL TOGGLE (ON MEET CHARLIE PAGE)
     ========================================================================== */
  const togglePortfolioBtn = document.getElementById('toggle-portfolio-btn');
  const portfolioSection = document.getElementById('portfolio-section');
  if (togglePortfolioBtn && portfolioSection) {
    togglePortfolioBtn.addEventListener('click', () => {
      const isVisible = portfolioSection.classList.contains('active');
      if (isVisible) {
        portfolioSection.classList.remove('active');
        togglePortfolioBtn.setAttribute('aria-expanded', 'false');
        togglePortfolioBtn.querySelector('span:first-child').textContent = 'Explore Video Portfolio';
      } else {
        portfolioSection.classList.add('active');
        togglePortfolioBtn.setAttribute('aria-expanded', 'true');
        togglePortfolioBtn.querySelector('span:first-child').textContent = 'Hide Video Portfolio';
        portfolioSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    });
  }

  /* ==========================================================================
     7. COPY EMAIL TO CLIPBOARD
     ========================================================================== */
  const copyBtn = document.getElementById('copy-email-btn');
  const copyBtnText = document.getElementById('copy-btn-text');
  const emailVal = 'abam.enquiries@gmail.com';

  if (copyBtn) {
    copyBtn.addEventListener('click', () => {
      navigator.clipboard.writeText(emailVal).then(() => {
        if (copyBtnText) copyBtnText.textContent = 'Copied!';
        copyBtn.style.borderColor = 'var(--text-primary)';
        setTimeout(() => {
          if (copyBtnText) copyBtnText.textContent = 'Copy';
          copyBtn.style.borderColor = '';
        }, 2000);
      }).catch(err => {
        console.error('Failed to copy email:', err);
      });
    });
  }

  /* ==========================================================================
     8. LIVE CLOCK (BRISBANE TIME: AEST / UTC+10)
     ========================================================================== */
  const liveClockEl = document.getElementById('live-clock');

  function updateClock() {
    if (!liveClockEl) return;
    const now = new Date();
    try {
      const timeStr = now.toLocaleTimeString('en-AU', {
        timeZone: 'Australia/Brisbane',
        hour12: false,
        hour: '2-digit',
        minute: '2-digit',
        second: '2-digit'
      });
      liveClockEl.textContent = `BRISBANE TIME: ${timeStr}`;
    } catch (e) {
      const timeStr = now.toLocaleTimeString();
      liveClockEl.textContent = `BRISBANE TIME: ${timeStr}`;
    }
  }

  updateClock();
  setInterval(updateClock, 1000);

  /* ==========================================================================
     9. MOBILE NAVIGATION DRAWER
     ========================================================================== */
  const mobileToggle = document.getElementById('mobile-toggle');
  const mobileDrawer = document.getElementById('mobile-drawer');

  if (mobileToggle && mobileDrawer) {
    mobileToggle.addEventListener('click', () => {
      const isOpen = mobileDrawer.classList.toggle('open');
      mobileDrawer.setAttribute('aria-hidden', String(!isOpen));
      mobileToggle.classList.toggle('active');
    });

    mobileDrawer.querySelectorAll('.mobile-link').forEach(link => {
      link.addEventListener('click', () => {
        mobileDrawer.classList.remove('open');
        mobileDrawer.setAttribute('aria-hidden', 'true');
        mobileToggle.classList.remove('active');
      });
    });
  }

  /* ==========================================================================
     10. BACK TO TOP BUTTON
     ========================================================================== */
  const backToTopBtn = document.getElementById('back-to-top');
  if (backToTopBtn) {
    backToTopBtn.addEventListener('click', () => {
      window.scrollTo({
        top: 0,
        behavior: 'smooth'
      });
    });
  }

  console.log('STATUS QUO. — Charlie | Video Portfolio & Substack Dispatches loaded.');
});
