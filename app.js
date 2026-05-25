/**
 * LuxStream - Single Page Video App
 * Tab navigation, page switching, video player controls
 */

(function () {
  'use strict';

  const PAGES = {
    home: 'page-home',
    trending: 'page-trending',
    categories: 'page-categories',
    profile: 'page-profile',
    player: 'page-player',
  };

  const VIDEO_DATA = {
    'hero-home': {
      title: '《银翼时空》：重新定义数字极简主义',
      poster: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800&h=450&fit=crop',
    },
    'discover-1': {
      title: '深蓝之境：探索马里亚纳海沟的未知生命',
      poster: 'https://images.unsplash.com/photo-1559827260-dc66d52bef19?w=800&h=450&fit=crop',
    },
    'discover-2': {
      title: '极简建筑美学：北欧设计的灵魂',
      poster: 'https://images.unsplash.com/photo-1487958449943-2429e8be8625?w=800&h=450&fit=crop',
    },
    'discover-3': {
      title: '未来城市 2077：当霓虹灯照亮夜空',
      poster: 'https://images.unsplash.com/photo-1519501025264-65ba15a82390?w=800&h=450&fit=crop',
    },
    'discover-4': {
      title: '格鲁吉亚旅行日记：高加索山脉的秘境',
      poster: 'https://images.unsplash.com/photo-1566073771259-6a8506099945?w=800&h=450&fit=crop',
    },
    'recommend-1': {
      title: '生命律动：从森林到深海的万物生息',
      poster: 'https://images.unsplash.com/photo-1441974231531-c6227db76b6e?w=800&h=450&fit=crop',
    },
    'trending-top1': {
      title: '【4K沉浸式】环球极光之旅：跨越三千公里的极致浪漫',
      poster: 'https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?w=800&h=450&fit=crop',
    },
    'rising-1': {
      title: '赛博朋克 2077：幻影自由 - 全程 4K 极限画质沉浸式体验报告',
      poster: 'https://images.unsplash.com/photo-1614850523459-c2f4c699c52e?w=800&h=450&fit=crop',
    },
    'rising-2': {
      title: '极简主义生活方式：断舍离的艺术',
      poster: 'https://images.unsplash.com/photo-1494438639946-1ebd1d20bf85?w=800&h=450&fit=crop',
    },
    'rank-5': {
      title: '深度对话：如何在快节奏时代保持深度思考的能力',
      poster: 'https://images.unsplash.com/photo-1522202176988-66273c2fd55f?w=800&h=450&fit=crop',
    },
    'rank-6': {
      title: '宇宙探索：韦伯望远镜揭示的宇宙起源秘密',
      poster: 'https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=800&h=450&fit=crop',
    },
    'rank-7': {
      title: '编程艺术：从零开始构建你的第一个 AI 应用',
      poster: 'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=800&h=450&fit=crop',
    },
    'theme-1': {
      title: '奥斯卡获奖佳作精选合集',
      poster: 'https://images.unsplash.com/photo-1489599849927-2ee91cede3ba?w=800&h=450&fit=crop',
    },
    'theme-2': {
      title: '周末超燃动作片特辑',
      poster: 'https://images.unsplash.com/photo-1517604931442-7e0c8ed2963c?w=800&h=450&fit=crop',
    },
    'rec-1': {
      title: '2024年最值得期待的十大科幻电影',
      poster: 'https://images.unsplash.com/photo-1519501025264-65ba15a82390?w=800&h=450&fit=crop',
    },
    'rec-2': {
      title: '极简生活：如何在繁杂世界中找到内心平静',
      poster: 'https://images.unsplash.com/photo-1494438639946-1ebd1d20bf85?w=800&h=450&fit=crop',
    },
    'rec-3': {
      title: '4K 延时摄影：喜马拉雅山的星空',
      poster: 'https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?w=800&h=450&fit=crop',
    },
    'rec-4': {
      title: '未来科技：量子计算机将如何改变世界',
      poster: 'https://images.unsplash.com/photo-1518770660439-4636190af475?w=800&h=450&fit=crop',
    },
  };

  const DEFAULT_VIDEO = {
    title: '赛博朋克 2077：幻影自由 - 全程 4K 极限画质沉浸式体验报告',
    poster: 'https://images.unsplash.com/photo-1614850523459-c2f4c699c52e?w=800&h=450&fit=crop',
  };

  const VIDEO_SRC = 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4';

  let currentTab = 'home';
  let previousPage = 'home';
  let overlayTimer = null;

  const bottomNav = document.getElementById('bottom-nav');
  const video = document.getElementById('main-video');
  const playerTitle = document.getElementById('player-title');
  const playerOverlay = document.getElementById('player-overlay');
  const btnPlayPause = document.getElementById('btn-play-pause');
  const btnMiniPause = document.getElementById('btn-mini-pause');
  const iconPlay = document.getElementById('icon-play');
  const iconPause = document.getElementById('icon-pause');
  const progressBar = document.getElementById('progress-bar');
  const progressFill = document.getElementById('progress-fill');
  const progressThumb = document.getElementById('progress-thumb');
  const timeCurrent = document.getElementById('time-current');
  const timeTotal = document.getElementById('time-total');
  const homeTabLabel = document.querySelector('[data-label-home]');

  function showPage(pageKey) {
    Object.entries(PAGES).forEach(([key, id]) => {
      const el = document.getElementById(id);
      if (!el) return;
      el.classList.toggle('active', key === pageKey);
    });

    const isPlayer = pageKey === 'player';
    document.body.classList.toggle('player-active', isPlayer);
    bottomNav.style.display = isPlayer ? 'none' : '';

    if (pageKey !== 'player') {
      currentTab = pageKey;
      updateTabUI(pageKey);
      updateHomeTabLabel(pageKey);
    }

    window.scrollTo(0, 0);
    const activePage = document.getElementById(PAGES[pageKey]);
    if (activePage) activePage.scrollTop = 0;
  }

  function updateTabUI(activeTab) {
    document.querySelectorAll('.tab-btn').forEach((btn) => {
      btn.classList.toggle('active', btn.dataset.tab === activeTab);
    });
  }

  function updateHomeTabLabel(activeTab) {
    if (!homeTabLabel) return;
    homeTabLabel.textContent = activeTab === 'home' ? '精选' : '首页';
  }

  function openPlayer(videoId) {
    previousPage = currentTab;
    const data = VIDEO_DATA[videoId] || DEFAULT_VIDEO;

    playerTitle.textContent = data.title;
    video.poster = data.poster;
    video.load();

    showPage('player');
    resetOverlayTimer();
  }

  function closePlayer() {
    video.pause();
    updatePlayIcons(false);
    showPage(previousPage || 'home');
  }

  function togglePlay() {
    if (video.paused) {
      video.play().catch(() => {});
    } else {
      video.pause();
    }
    resetOverlayTimer();
  }

  function updatePlayIcons(isPlaying) {
    iconPlay.classList.toggle('hidden', isPlaying);
    iconPause.classList.toggle('hidden', !isPlaying);
  }

  function formatTime(seconds) {
    if (!isFinite(seconds)) return '00:00';
    const m = Math.floor(seconds / 60);
    const s = Math.floor(seconds % 60);
    return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
  }

  function updateProgress() {
    const pct = video.duration ? (video.currentTime / video.duration) * 100 : 0;
    progressFill.style.width = `${pct}%`;
    progressThumb.style.left = `${pct}%`;
    timeCurrent.textContent = formatTime(video.currentTime);
    timeTotal.textContent = formatTime(video.duration);
  }

  function seekVideo(e) {
    const rect = progressBar.getBoundingClientRect();
    const ratio = Math.max(0, Math.min(1, (e.clientX - rect.left) / rect.width));
    if (video.duration) {
      video.currentTime = ratio * video.duration;
    }
    resetOverlayTimer();
  }

  function resetOverlayTimer() {
    playerOverlay.classList.remove('hidden');
    clearTimeout(overlayTimer);
    if (!video.paused) {
      overlayTimer = setTimeout(() => {
        playerOverlay.classList.add('hidden');
      }, 3000);
    }
  }

  function initTabNavigation() {
    document.querySelectorAll('.tab-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        const tab = btn.dataset.tab;
        if (tab && PAGES[tab]) {
          showPage(tab);
        }
      });
    });
  }

  function initPillGroups() {
    document.querySelectorAll('.flex.gap-2.overflow-x-auto, .flex.gap-3.overflow-x-auto').forEach((group) => {
      const pills = group.querySelectorAll('.pill');
      if (pills.length === 0) return;
      pills.forEach((pill) => {
        pill.addEventListener('click', () => {
          pills.forEach((p) => p.classList.remove('active'));
          pill.classList.add('active');
        });
      });
    });
  }

  function initPlayTriggers() {
    document.querySelectorAll('[data-play]').forEach((el) => {
      el.addEventListener('click', () => {
        openPlayer(el.dataset.play);
      });
    });
  }

  function initPlayerControls() {
    document.getElementById('btn-back').addEventListener('click', closePlayer);

    btnPlayPause.addEventListener('click', (e) => {
      e.stopPropagation();
      togglePlay();
    });

    btnMiniPause.addEventListener('click', (e) => {
      e.stopPropagation();
      togglePlay();
    });

    playerOverlay.addEventListener('click', (e) => {
      if (e.target === playerOverlay || e.target.closest('#btn-play-pause')) return;
      togglePlay();
    });

    video.addEventListener('play', () => {
      updatePlayIcons(true);
      resetOverlayTimer();
    });

    video.addEventListener('pause', () => {
      updatePlayIcons(false);
      playerOverlay.classList.remove('hidden');
      clearTimeout(overlayTimer);
    });

    video.addEventListener('timeupdate', updateProgress);
    video.addEventListener('loadedmetadata', updateProgress);

    progressBar.addEventListener('click', seekVideo);

    document.getElementById('btn-logout')?.addEventListener('click', (e) => {
      e.preventDefault();
      alert('您已退出登录');
    });
  }

  function init() {
    initTabNavigation();
    initPillGroups();
    initPlayTriggers();
    initPlayerControls();
    showPage('home');
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
