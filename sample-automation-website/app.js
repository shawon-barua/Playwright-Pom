// Nexus QA Sandbox Application Logic

const state = {
  activeView: 'timeline',
  products: [
    {
      id: 0,
      name: 'Sony WH-1000XM5 Wireless Headphones',
      category: 'Audio',
      price: '$399.00',
      icon: '🎧',
      desc: 'Industry-leading noise canceling wireless over-ear headphones with exceptional acoustics.'
    },
    {
      id: 1,
      name: 'Google Pixel 9 Pro 256GB',
      category: 'Phones',
      price: '$999.00',
      icon: '📱',
      desc: 'Advanced Gemini AI built-in with triple rear camera system and Super Actua display.'
    },
    {
      id: 2,
      name: 'Apple MacBook Pro 16" M3 Max',
      category: 'Laptops',
      price: '$2,499.00',
      icon: '💻',
      desc: 'Liquid Retina XDR display, 36GB Unified Memory, 1TB SSD storage engineered for pro developers.'
    },
    {
      id: 3,
      name: 'Apple Watch Ultra 2',
      category: 'Wearables',
      price: '$799.00',
      icon: '⌚',
      desc: 'Rugged titanium case with precision dual-frequency GPS and up to 36 hours of battery life.'
    }
  ],
  addresses: [
    {
      firstName: 'Alex',
      lastName: 'Mercer',
      address: '742 Evergreen Terrace, Springfield, OR 97477'
    }
  ],
  inspectorOpen: false
};

// Initialize Application
document.addEventListener('DOMContentLoaded', () => {
  detectInitialRoute();
  renderAddresses();
  setupPOMInspector();
});

// URL Routing Detection (Supports BasePage navigate paths)
function detectInitialRoute() {
  const path = window.location.pathname.toLowerCase();
  const hash = window.location.hash.toLowerCase().replace('#', '');

  if (path.includes('timeline') || hash === 'timeline' || path.includes('${path}') || path === '/' || path === '') {
    navigateTo('timeline');
  } else if (path.includes('mypage') || hash === 'mypage') {
    navigateTo('mypage');
  } else if (path.includes('personal-info') || hash === 'personal-info') {
    navigateTo('personal-info');
  } else if (path.includes('shipping-address') || hash === 'shipping-address') {
    navigateTo('shipping-address');
  } else if (path.includes('add-address') || hash === 'add-address') {
    navigateTo('add-address');
  } else {
    navigateTo('timeline');
  }
}

// Navigation Method
function navigateTo(viewName) {
  state.activeView = viewName;

  // Update View Panels
  document.querySelectorAll('.view-panel').forEach(panel => {
    panel.classList.remove('active');
  });

  const activePanel = document.getElementById(`view-${viewName}`);
  if (activePanel) {
    activePanel.classList.add('active');
  }

  // Update Navbar Active State
  const timelineBtn = document.getElementById('timelineNavBtn');
  const mypageBtn = document.getElementById('mypage');

  if (timelineBtn) timelineBtn.classList.toggle('active', viewName === 'timeline');
  if (mypageBtn) mypageBtn.classList.toggle('active', viewName === 'mypage' || viewName === 'personal-info' || viewName === 'shipping-address' || viewName === 'add-address');

  if (viewName === 'add-address') {
    clearAddressError();
  }

  updatePOMInspectorHUD();
}

// Timeline Search Filtering
function handleSearch(query) {
  const lowerQuery = query.toLowerCase().trim();
  const container = document.getElementById('itemsContainer');
  const emptyState = document.getElementById('searchEmptyState');

  if (!container) return;

  const filtered = state.products.filter(p =>
    p.name.toLowerCase().includes(lowerQuery) || p.desc.toLowerCase().includes(lowerQuery)
  );

  if (emptyState) {
    emptyState.classList.toggle('hidden', filtered.length > 0);
  }

  container.innerHTML = filtered.map((item) => `
    <div class="item-card item" id="item-card-${item.id}" data-testid="item-card" onclick="openItemDetails(${item.id})">
      <div class="item-icon">${item.icon}</div>
      <div class="item-content">
        <span class="item-category">${item.category}</span>
        <h3 class="item-name item-title title">${item.name}</h3>
        <p class="item-desc">${item.desc}</p>
        <div class="item-foot">
          <span class="item-price">${item.price}</span>
          <span class="view-link">View Details &rarr;</span>
        </div>
      </div>
    </div>
  `).join('');
}

function handleSearchKey(event) {
  if (event.key === 'Enter') {
    handleSearch(event.target.value);
  }
}

// Item Details Modal
function openItemDetails(index) {
  const item = state.products[index] || state.products[2];
  const modal = document.getElementById('itemDetailsModal');
  
  if (!modal) return;

  document.getElementById('detailIcon').textContent = item.icon;
  document.getElementById('itemTitle').textContent = item.name;
  document.getElementById('detailDesc').textContent = item.desc;
  document.getElementById('detailPrice').textContent = item.price;

  modal.classList.remove('hidden');
}

function closeItemDetails() {
  const modal = document.getElementById('itemDetailsModal');
  if (modal) modal.classList.add('hidden');
}

function confirmPurchase() {
  showToast('Item purchased successfully!');
  closeItemDetails();
}

// Address Management (DOM APIs prevent XSS injection)
function renderAddresses() {
  const list = document.getElementById('shippingAddressList');
  if (!list) return;

  list.replaceChildren();

  state.addresses.forEach((addr, idx) => {
    const card = document.createElement('div');
    card.className = 'address-card address-item';
    card.id = `address-card-${idx}`;
    card.setAttribute('data-testid', 'address-card');

    const badge = document.createElement('div');
    badge.className = 'address-badge';
    badge.textContent = idx === 0 ? 'Default Delivery' : 'Saved Address';

    const textWrapper = document.createElement('div');
    textWrapper.className = 'address-text';

    const nameEl = document.createElement('strong');
    nameEl.textContent = `${addr.firstName} ${addr.lastName}`;

    const lineBreak = document.createElement('br');
    const addrNode = document.createTextNode(addr.address);

    textWrapper.append(nameEl, lineBreak, addrNode);
    card.append(badge, textWrapper);
    list.append(card);
  });
}

function showAddressError(message) {
  const errorEl = document.getElementById('addressFormError');
  if (!errorEl) return;
  errorEl.textContent = message;
  errorEl.classList.remove('hidden');
}

function clearAddressError() {
  const errorEl = document.getElementById('addressFormError');
  if (!errorEl) return;
  errorEl.textContent = '';
  errorEl.classList.add('hidden');
}

function submitNewAddress(event) {
  event.preventDefault();

  const firstName = document.getElementById('firstName').value.trim();
  const lastName = document.getElementById('lastName').value.trim();
  const address = document.getElementById('address').value.trim();

  if (!firstName) {
    showAddressError('First Name is required.');
    return;
  }
  if (!lastName) {
    showAddressError('Last Name is required.');
    return;
  }
  if (!address) {
    showAddressError('Street & Address Details is required.');
    return;
  }

  clearAddressError();

  // Add new address to state
  state.addresses.push({ firstName, lastName, address });
  renderAddresses();

  // Reset form
  document.getElementById('addressForm').reset();
  showToast('New shipping address saved successfully!');

  // Navigate back to My Page
  navigateTo('mypage');
}

// POM Inspector HUD Logic
function toggleTestInspector() {
  state.inspectorOpen = !state.inspectorOpen;
  const drawer = document.getElementById('pomInspectorDrawer');
  if (drawer) {
    drawer.classList.toggle('hidden', !state.inspectorOpen);
  }
}

function setupPOMInspector() {
  updatePOMInspectorHUD();
}

function updatePOMInspectorHUD() {
  const routeEl = document.getElementById('inspectorRoute');
  const classEl = document.getElementById('inspectorPOMClass');
  const selectorsEl = document.getElementById('inspectorSelectors');

  if (!routeEl || !classEl || !selectorsEl) return;

  const view = state.activeView;

  if (view === 'timeline') {
    routeEl.textContent = '/timeline';
    classEl.textContent = 'TimeLine / ItemDetails';
    selectorsEl.textContent = `h1.timeline-header\ninput[type="search"]\n.item-title, h2.title\ntext=My Page`;
  } else if (view === 'mypage') {
    routeEl.textContent = '/mypage';
    classEl.textContent = 'MyPage';
    selectorsEl.textContent = `.mypage-header\ntext=Personal Information`;
  } else if (view === 'personal-info') {
    routeEl.textContent = '/personal-info';
    classEl.textContent = 'PersonalInfo';
    selectorsEl.textContent = `.personal-info-header\ntext=Shipping Address`;
  } else if (view === 'shipping-address') {
    routeEl.textContent = '/shipping-address';
    classEl.textContent = 'ShippingAddress';
    selectorsEl.textContent = `.addresses-header\ntext=Add Shipping\n.address-item`;
  } else if (view === 'add-address') {
    routeEl.textContent = '/add-address';
    classEl.textContent = 'AddAddress';
    selectorsEl.textContent = `.form-header\ninput[name="firstname"]\ninput[name="lastname"]\ninput[name="address"]\nbutton:has-text("Save")`;
  }
}

// Toast Notifications
function showToast(msg) {
  const toast = document.getElementById('toastNotification');
  if (!toast) return;

  toast.textContent = msg;
  toast.classList.remove('hidden');

  setTimeout(() => {
    toast.classList.add('hidden');
  }, 3000);
}
