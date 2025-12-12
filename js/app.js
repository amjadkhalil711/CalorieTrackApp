(function () {
  if (typeof window === 'undefined' || typeof document === 'undefined') return;

  const DEFAULT_DATA_URLS = [
    './data/landmarks.json',
    './data/landmarks-data.json',
    './landmarks.json',
    './data.json',
  ];

  const FOCUSABLE_SELECTOR = [
    'a[href]',
    'button:not([disabled])',
    'input:not([disabled])',
    'select:not([disabled])',
    'textarea:not([disabled])',
    '[tabindex]:not([tabindex="-1"])',
  ].join(',');

  function uniq(values) {
    return Array.from(new Set(values.filter(Boolean)));
  }

  function pickFirstGlobalDataset() {
    const candidates = [
      'LANDMARKS_DATA',
      'landmarksData',
      'landmarksDataset',
      'DATASET',
      'LANDMARKS',
    ];

    for (const key of candidates) {
      const value = window[key];
      if (value) return value;
    }

    return null;
  }

  function normalizeLandmark(raw, { cityFallback, index }) {
    const name = raw?.name ?? raw?.title ?? raw?.landmark ?? '';
    const city = raw?.city ?? raw?.مدينة ?? cityFallback ?? '';
    const type = raw?.type ?? raw?.category ?? raw?.kind ?? raw?.نوع ?? '';
    const description = raw?.description ?? raw?.details ?? raw?.about ?? raw?.وصف ?? '';

    const imageUrl = raw?.imageUrl ?? raw?.image ?? raw?.img ?? raw?.photo ?? '';

    const coords =
      raw?.coordinates ??
      raw?.coord ??
      raw?.location ??
      raw?.geo ??
      null;

    const lat =
      typeof raw?.lat === 'number'
        ? raw.lat
        : typeof coords?.lat === 'number'
          ? coords.lat
          : typeof coords?.latitude === 'number'
            ? coords.latitude
            : null;

    const lng =
      typeof raw?.lng === 'number'
        ? raw.lng
        : typeof raw?.lon === 'number'
          ? raw.lon
          : typeof raw?.long === 'number'
            ? raw.long
            : typeof coords?.lng === 'number'
              ? coords.lng
              : typeof coords?.lon === 'number'
                ? coords.lon
                : typeof coords?.longitude === 'number'
                  ? coords.longitude
                  : null;

    const id =
      raw?.id ??
      raw?._id ??
      `${String(city || 'city')}-${String(name || 'landmark')}-${index}`
        .toLowerCase()
        .replaceAll(/\s+/g, '-')
        .replaceAll(/[^a-z0-9\-]/g, '');

    return {
      id,
      name,
      city,
      type,
      description,
      imageUrl,
      coordinates: lat != null && lng != null ? { lat, lng } : null,
      raw,
    };
  }

  function normalizeDataset(rawDataset) {
    if (!rawDataset) return [];

    if (Array.isArray(rawDataset)) {
      return rawDataset.map((lm, index) => normalizeLandmark(lm, { index }));
    }

    if (Array.isArray(rawDataset?.cities)) {
      const cityItems = rawDataset.cities;
      const normalized = [];
      for (const cityItem of cityItems) {
        const cityName = cityItem?.name ?? cityItem?.city ?? cityItem?.title ?? '';
        const landmarks = cityItem?.landmarks ?? cityItem?.items ?? [];
        if (!Array.isArray(landmarks)) continue;
        for (let i = 0; i < landmarks.length; i += 1) {
          normalized.push(
            normalizeLandmark(landmarks[i], {
              cityFallback: cityName,
              index: normalized.length,
            })
          );
        }
      }
      return normalized;
    }

    if (typeof rawDataset === 'object') {
      const normalized = [];
      for (const [cityName, landmarks] of Object.entries(rawDataset)) {
        if (!Array.isArray(landmarks)) continue;
        for (let i = 0; i < landmarks.length; i += 1) {
          normalized.push(
            normalizeLandmark(landmarks[i], {
              cityFallback: cityName,
              index: normalized.length,
            })
          );
        }
      }
      return normalized;
    }

    return [];
  }

  async function tryFetchJson(url) {
    const response = await fetch(url, { cache: 'no-store' });
    if (!response.ok) throw new Error(`HTTP ${response.status}`);
    return response.json();
  }

  async function loadDataset({ dataset, urls = DEFAULT_DATA_URLS } = {}) {
    if (dataset) return dataset;

    const globalDataset = pickFirstGlobalDataset();
    if (globalDataset) return globalDataset;

    for (const url of urls) {
      try {
        return await tryFetchJson(url);
      } catch {
        // continue
      }
    }

    return null;
  }

  function getOrCreateElement(selector, create) {
    const existing = document.querySelector(selector);
    if (existing) return existing;
    return create();
  }

  function ensureBaseLayout() {
    const root = getOrCreateElement('#app', () => {
      const el = document.createElement('div');
      el.id = 'app';
      document.body.appendChild(el);
      return el;
    });

    const sidebar = getOrCreateElement('#sidebar', () => {
      const el = document.createElement('aside');
      el.id = 'sidebar';
      root.appendChild(el);
      return el;
    });

    const cityList = getOrCreateElement(
      '#city-list',
      () => {
        const el = document.createElement('ul');
        el.id = 'city-list';
        sidebar.appendChild(el);
        return el;
      }
    );

    const main = getOrCreateElement('#main', () => {
      const el = document.createElement('main');
      el.id = 'main';
      root.appendChild(el);
      return el;
    });

    const filter = getOrCreateElement('#type-filter', () => {
      const wrapper = document.createElement('div');
      wrapper.id = 'type-filter-wrapper';
      const label = document.createElement('label');
      label.htmlFor = 'type-filter';
      label.textContent = 'تصفية حسب النوع';

      const select = document.createElement('select');
      select.id = 'type-filter';

      wrapper.appendChild(label);
      wrapper.appendChild(select);
      main.appendChild(wrapper);
      return select;
    });

    const landmarksContainer = getOrCreateElement(
      '#landmarks-container',
      () => {
        const el = document.createElement('section');
        el.id = 'landmarks-container';
        main.appendChild(el);
        return el;
      }
    );

    const modalRoot = getOrCreateElement('#landmark-modal-root', () => {
      const el = document.createElement('div');
      el.id = 'landmark-modal-root';
      document.body.appendChild(el);
      return el;
    });

    return {
      root,
      sidebar,
      cityList,
      filter,
      landmarksContainer,
      modalRoot,
    };
  }

  function getElements() {
    const base = ensureBaseLayout();

    const cityList =
      document.querySelector('[data-city-list]') ||
      document.getElementById('cityList') ||
      document.getElementById('city-list') ||
      base.cityList;

    const filter =
      document.querySelector('[data-type-filter]') ||
      document.getElementById('typeFilter') ||
      document.getElementById('type-filter') ||
      base.filter;

    const landmarksContainer =
      document.querySelector('[data-landmarks]') ||
      document.getElementById('landmarks') ||
      document.getElementById('landmarksContainer') ||
      document.getElementById('landmarks-container') ||
      base.landmarksContainer;

    const modalRoot =
      document.querySelector('[data-modal-root]') ||
      document.getElementById('landmarkModalRoot') ||
      document.getElementById('landmark-modal-root') ||
      base.modalRoot;

    return { cityList, filter, landmarksContainer, modalRoot };
  }

  function buildMapsUrl(coordinates) {
    if (!coordinates) return null;
    const { lat, lng } = coordinates;
    if (typeof lat !== 'number' || typeof lng !== 'number') return null;
    return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(`${lat},${lng}`)}`;
  }

  function openMapInNewTab(url) {
    if (!url) return { ok: false, reason: 'missing-url' };

    try {
      const opened = window.open(url, '_blank', 'noopener,noreferrer');
      if (!opened) return { ok: false, reason: 'blocked' };
      return { ok: true };
    } catch {
      return { ok: false, reason: 'error' };
    }
  }

  function renderEmptyState(container, message) {
    container.innerHTML = '';
    const el = document.createElement('div');
    el.className = 'empty-state';
    el.textContent = message;
    container.appendChild(el);
  }

  function createLandmarkCard(landmark, onOpen) {
    const button = document.createElement('button');
    button.type = 'button';
    button.className = 'landmark-card';
    button.dataset.landmarkId = landmark.id;
    button.setAttribute('aria-label', landmark.name ? `عرض تفاصيل: ${landmark.name}` : 'عرض التفاصيل');

    const title = document.createElement('h3');
    title.className = 'landmark-title';
    title.textContent = landmark.name || 'بدون اسم';

    const meta = document.createElement('div');
    meta.className = 'landmark-meta';

    const city = document.createElement('span');
    city.className = 'landmark-city';
    city.textContent = landmark.city || '';

    const type = document.createElement('span');
    type.className = 'landmark-type';
    type.textContent = landmark.type || '';

    meta.appendChild(city);
    if (landmark.type) meta.appendChild(type);

    button.appendChild(title);
    button.appendChild(meta);

    if (landmark.imageUrl) {
      const img = document.createElement('img');
      img.className = 'landmark-image';
      img.alt = landmark.name || '';
      img.loading = 'lazy';
      img.src = landmark.imageUrl;
      button.insertBefore(img, title);
    }

    button.addEventListener('click', () => onOpen(landmark));

    return button;
  }

  function createModal(modalRoot) {
    const overlay = document.createElement('div');
    overlay.className = 'modal-overlay';
    overlay.hidden = true;

    const dialog = document.createElement('div');
    dialog.className = 'modal-dialog';
    dialog.setAttribute('role', 'dialog');
    dialog.setAttribute('aria-modal', 'true');

    const title = document.createElement('h2');
    title.className = 'modal-title';
    title.id = 'landmark-modal-title';

    const close = document.createElement('button');
    close.type = 'button';
    close.className = 'modal-close';
    close.setAttribute('aria-label', 'إغلاق');
    close.textContent = '×';

    const body = document.createElement('div');
    body.className = 'modal-body';

    const description = document.createElement('p');
    description.className = 'modal-description';

    const details = document.createElement('dl');
    details.className = 'modal-details';

    const mapRow = document.createElement('div');
    mapRow.className = 'modal-map-row';

    const mapButton = document.createElement('button');
    mapButton.type = 'button';
    mapButton.className = 'modal-map-button';
    mapButton.textContent = 'عرض على الخريطة';

    const mapFallback = document.createElement('div');
    mapFallback.className = 'modal-map-fallback';

    mapRow.appendChild(mapButton);
    mapRow.appendChild(mapFallback);

    body.appendChild(description);
    body.appendChild(details);
    body.appendChild(mapRow);

    dialog.appendChild(close);
    dialog.appendChild(title);
    dialog.appendChild(body);

    dialog.setAttribute('aria-labelledby', title.id);

    overlay.appendChild(dialog);
    modalRoot.appendChild(overlay);

    return {
      overlay,
      dialog,
      title,
      close,
      description,
      details,
      mapButton,
      mapFallback,
    };
  }

  function getFocusableElements(container) {
    return Array.from(container.querySelectorAll(FOCUSABLE_SELECTOR)).filter(
      (el) => !el.hasAttribute('disabled') && el.getAttribute('aria-hidden') !== 'true'
    );
  }

  function createFocusTrap(dialog, onEscape) {
    function onKeyDown(event) {
      if (event.key === 'Escape') {
        event.preventDefault();
        onEscape();
        return;
      }

      if (event.key !== 'Tab') return;

      const focusables = getFocusableElements(dialog);
      if (focusables.length === 0) return;

      const first = focusables[0];
      const last = focusables[focusables.length - 1];
      const active = document.activeElement;

      if (event.shiftKey) {
        if (active === first || !dialog.contains(active)) {
          event.preventDefault();
          last.focus();
        }
        return;
      }

      if (active === last) {
        event.preventDefault();
        first.focus();
      }
    }

    return {
      activate() {
        document.addEventListener('keydown', onKeyDown);
      },
      deactivate() {
        document.removeEventListener('keydown', onKeyDown);
      },
    };
  }

  function createApp({ elements, dataset }) {
    const els = elements ?? getElements();

    const state = {
      landmarks: [],
      cities: [],
      typesByCity: new Map(),
      selectedCity: null,
      selectedType: 'all',
      activeLandmark: null,
      modalOpen: false,
    };

    let modal = null;
    let focusTrap = null;
    let lastFocusedEl = null;
    let lastBodyOverflow = '';

    function computeCitiesAndTypes(landmarks) {
      const cities = uniq(landmarks.map((l) => l.city)).sort((a, b) => a.localeCompare(b, 'ar'));
      const typesByCity = new Map();

      for (const city of cities) {
        const types = uniq(landmarks.filter((l) => l.city === city).map((l) => l.type)).sort((a, b) =>
          a.localeCompare(b, 'ar')
        );
        typesByCity.set(city, types);
      }

      return { cities, typesByCity };
    }

    function setActiveCity(city) {
      state.selectedCity = city;
      state.selectedType = 'all';
      render();

      if (els.landmarksContainer?.scrollIntoView) {
        els.landmarksContainer.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    }

    function setActiveType(type) {
      state.selectedType = type;
      renderLandmarks();

      if (els.landmarksContainer?.scrollIntoView) {
        els.landmarksContainer.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    }

    function openLandmarkModal(landmark) {
      if (!modal) modal = createModal(els.modalRoot);

      state.activeLandmark = landmark;
      state.modalOpen = true;

      lastFocusedEl = document.activeElement;
      lastBodyOverflow = document.body.style.overflow;
      document.body.style.overflow = 'hidden';

      modal.title.textContent = landmark.name || 'تفاصيل المعلم';

      const descriptionText = (landmark.description || '').trim();
      modal.description.textContent = descriptionText || 'لا توجد تفاصيل إضافية.';

      modal.details.innerHTML = '';

      const addDetail = (label, value) => {
        if (value == null) return;
        const text = String(value).trim();
        if (!text) return;

        const dt = document.createElement('dt');
        dt.textContent = label;

        const dd = document.createElement('dd');
        dd.textContent = text;

        modal.details.appendChild(dt);
        modal.details.appendChild(dd);
      };

      addDetail('المدينة', landmark.city);
      addDetail('النوع', landmark.type);

      if (landmark.coordinates) {
        addDetail('الإحداثيات', `${landmark.coordinates.lat}, ${landmark.coordinates.lng}`);
      }

      const excludedKeys = new Set([
        'id',
        '_id',
        'name',
        'title',
        'landmark',
        'city',
        'type',
        'category',
        'kind',
        'description',
        'details',
        'about',
        'image',
        'imageUrl',
        'img',
        'photo',
        'coordinates',
        'coord',
        'location',
        'geo',
        'lat',
        'lng',
        'lon',
        'long',
        'latitude',
        'longitude',
        'مدينة',
        'نوع',
        'وصف',
      ]);

      const raw = landmark.raw && typeof landmark.raw === 'object' ? landmark.raw : {};
      for (const [key, value] of Object.entries(raw)) {
        if (excludedKeys.has(key)) continue;
        if (value == null) continue;
        if (Array.isArray(value)) {
          addDetail(key, value.join('، '));
          continue;
        }
        if (typeof value === 'object') continue;
        addDetail(key, value);
      }

      modal.details.hidden = modal.details.children.length === 0;

      const mapsUrl = buildMapsUrl(landmark.coordinates);
      modal.mapFallback.innerHTML = '';

      if (mapsUrl) {
        modal.mapButton.disabled = false;
        modal.mapButton.onclick = () => {
          const result = openMapInNewTab(mapsUrl);
          if (result.ok) return;

          const fallback = document.createElement('div');
          fallback.className = 'modal-map-fallback-message';

          if (result.reason === 'blocked') {
            fallback.textContent = 'قد يكون المتصفح منع فتح نافذة جديدة. استخدم الرابط التالي:';
          } else {
            fallback.textContent = 'تعذر فتح الخرائط. استخدم الرابط التالي:';
          }

          const link = document.createElement('a');
          link.href = mapsUrl;
          link.target = '_blank';
          link.rel = 'noopener noreferrer';
          link.textContent = mapsUrl;

          modal.mapFallback.innerHTML = '';
          modal.mapFallback.appendChild(fallback);
          modal.mapFallback.appendChild(link);
        };
      } else {
        modal.mapButton.disabled = true;
        modal.mapButton.onclick = null;

        const msg = document.createElement('div');
        msg.className = 'modal-map-fallback-message';
        msg.textContent = 'لا توجد إحداثيات لهذا المعلم لعرضه على الخريطة.';
        modal.mapFallback.appendChild(msg);
      }

      modal.overlay.hidden = false;
      modal.overlay.setAttribute('aria-hidden', 'false');

      const closeModal = () => closeLandmarkModal();

      if (focusTrap) focusTrap.deactivate();
      focusTrap = createFocusTrap(modal.dialog, closeModal);
      focusTrap.activate();

      modal.close.onclick = closeModal;

      modal.overlay.onclick = (e) => {
        if (e.target === modal.overlay) closeModal();
      };

      requestAnimationFrame(() => {
        const focusables = getFocusableElements(modal.dialog);
        (focusables[0] ?? modal.close).focus();
      });
    }

    function closeLandmarkModal() {
      if (!modal || !state.modalOpen) return;

      state.modalOpen = false;
      state.activeLandmark = null;

      if (focusTrap) focusTrap.deactivate();

      modal.overlay.hidden = true;
      modal.overlay.setAttribute('aria-hidden', 'true');

      document.body.style.overflow = lastBodyOverflow;

      if (lastFocusedEl && typeof lastFocusedEl.focus === 'function') {
        requestAnimationFrame(() => lastFocusedEl.focus());
      }
    }

    function renderCities() {
      const container = els.cityList;
      if (!container) return;

      container.innerHTML = '';

      for (const city of state.cities) {
        const li = document.createElement('li');
        li.className = 'city-item';

        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'city-button';
        btn.textContent = city;

        if (city === state.selectedCity) {
          btn.classList.add('is-active');
          btn.setAttribute('aria-current', 'page');
        }

        btn.addEventListener('click', () => setActiveCity(city));
        li.appendChild(btn);
        container.appendChild(li);
      }

      if (state.cities.length === 0) {
        const li = document.createElement('li');
        li.className = 'city-item city-item--empty';
        li.textContent = 'لا توجد مدن.';
        container.appendChild(li);
      }
    }

    function renderFilter() {
      const select = els.filter;
      if (!select) return;

      const types = state.typesByCity.get(state.selectedCity) ?? [];

      select.innerHTML = '';

      const allOption = document.createElement('option');
      allOption.value = 'all';
      allOption.textContent = 'الكل';
      select.appendChild(allOption);

      for (const type of types) {
        const option = document.createElement('option');
        option.value = type;
        option.textContent = type;
        select.appendChild(option);
      }

      select.value = state.selectedType;

      select.onchange = (e) => {
        const value = e.target.value;
        setActiveType(value);
      };
    }

    function getVisibleLandmarks() {
      return state.landmarks
        .filter((l) => l.city === state.selectedCity)
        .filter((l) => state.selectedType === 'all' || l.type === state.selectedType);
    }

    function renderLandmarks() {
      const container = els.landmarksContainer;
      if (!container) return;

      const landmarks = getVisibleLandmarks();

      container.innerHTML = '';

      if (!state.selectedCity) {
        renderEmptyState(container, 'اختر مدينة لعرض المعالم.');
        return;
      }

      if (landmarks.length === 0) {
        renderEmptyState(container, 'لا توجد معالم تطابق التصفية الحالية.');
        return;
      }

      const grid = document.createElement('div');
      grid.className = 'landmarks-grid';

      for (const landmark of landmarks) {
        grid.appendChild(createLandmarkCard(landmark, openLandmarkModal));
      }

      container.appendChild(grid);
    }

    function render() {
      renderCities();
      renderFilter();
      renderLandmarks();
    }

    async function init() {
      document.documentElement.style.scrollBehavior = 'smooth';

      const raw = await loadDataset({ dataset });
      const landmarks = normalizeDataset(raw);

      state.landmarks = landmarks;

      if (landmarks.length === 0) {
        renderCities();
        renderFilter();
        renderEmptyState(els.landmarksContainer, 'تعذر تحميل بيانات المعالم أو أن البيانات فارغة.');
        return;
      }

      const { cities, typesByCity } = computeCitiesAndTypes(landmarks);
      state.cities = cities;
      state.typesByCity = typesByCity;
      state.selectedCity = cities[0] ?? null;

      render();
    }

    return {
      init,
      render,
      closeLandmarkModal,
      state,
    };
  }

  async function initLandmarksApp(options = {}) {
    const app = createApp(options);
    await app.init();
    return app;
  }

  window.LandmarksApp = {
    initLandmarksApp,
    createApp,
    normalizeDataset,
  };

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', () => {
      initLandmarksApp().catch((err) => {
        console.error(err);
      });
    });
  } else {
    initLandmarksApp().catch((err) => {
      console.error(err);
    });
  }
})();
