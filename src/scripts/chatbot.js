const FB_URL = 'https://www.facebook.com/profile.php?id=61575469702456';

const panel = document.getElementById('chat-panel');
const toggle = document.getElementById('chat-toggle');
const closeBtn = document.getElementById('chat-close');
const resetBtn = document.getElementById('chat-reset');
const messagesEl = document.getElementById('chat-messages');
const form = document.getElementById('chat-form');
const input = document.getElementById('chat-input');
const quickEl = document.getElementById('chat-quick');

let isOpen = false;
let initialized = false;

function scrollToBottom() {
  messagesEl.scrollTop = messagesEl.scrollHeight;
}

function addMessage(sender, text, actions = []) {
  const row = document.createElement('div');
  row.className = `chat-msg ${sender}`;

  const bubble = document.createElement('div');
  bubble.className = 'chat-bubble';
  bubble.textContent = text;
  row.appendChild(bubble);

  if (actions.length) {
    const actionWrap = document.createElement('div');
    actionWrap.className = 'chat-actions';
    actions.forEach((act) => {
      if (act.href) {
        const a = document.createElement('a');
        a.className = 'chat-action-btn';
        a.href = act.href;
        if (act.external) {
          a.target = '_blank';
          a.rel = 'noopener';
        }
        a.textContent = act.label;
        actionWrap.appendChild(a);
      } else {
        const b = document.createElement('button');
        b.type = 'button';
        b.className = 'chat-action-btn';
        b.textContent = act.label;
        b.onclick = () => {
          if (act.service) {
            const tab = document.querySelector(`.tabs button[data-service="${act.service}"]`);
            if (tab) tab.click();
            const target = document.getElementById(act.scrollTo || 'offers');
            if (target) target.scrollIntoView({ behavior: 'smooth' });
            setOpen(false);
          } else if (act.scrollTo) {
            const target = document.getElementById(act.scrollTo);
            if (target) target.scrollIntoView({ behavior: 'smooth' });
            setOpen(false);
          }
        };
        actionWrap.appendChild(b);
      }
    });
    row.appendChild(actionWrap);
  }

  messagesEl.appendChild(row);
  scrollToBottom();
}

function showTyping() {
  const row = document.createElement('div');
  row.className = 'chat-msg bot typing-row';
  row.innerHTML = '<div class="chat-bubble typing" aria-label="Assistant is typing"><span></span><span></span><span></span></div>';
  messagesEl.appendChild(row);
  scrollToBottom();
  return row;
}

function getReply(raw) {
  const q = raw.toLowerCase();

  if (/(hello|hi|hey|good morning|good afternoon|good evening|kumusta|maayong)/.test(q)) {
    return {
      text: 'Maayong adlaw! Welcome to Impact Travel Asia in Cebu. I can help you with rates and packages for Cebu car rentals, scooters, Horizon 101 condos, and Cebu day tours. What are you planning for your trip?',
      actions: [
        { label: 'Explore Cebu Tours', scrollTo: 'cebu-packages' },
        { label: 'Browse All Services', service: 'all', scrollTo: 'offers' },
      ],
    };
  }

  if (/(oslob|whale|shark|tumalog)/.test(q)) {
    return {
      text: 'Our Oslob Whale Shark & Tumalog Falls day trip is ₱3,200 / person (full day, 10–12 hrs, min. 2 pax). It includes private A/C transport from Cebu City/Mactan, whale shark boat encounter, Tumalog Falls, and an optional Sumilon Sandbar stop.',
      actions: [
        { label: 'See Cebu Packages', scrollTo: 'cebu-packages' },
        { label: 'Inquire on Facebook ↗', href: FB_URL, external: true },
      ],
    };
  }

  if (/(kawasan|moalboal|canyoneer|sardine|badian)/.test(q)) {
    return {
      text: 'Our South Cebu: Moalboal & Kawasan Canyoneering package is ₱2,900 / person (full day, 10–12 hrs). It includes the Moalboal Sardine Run & Turtle Bay snorkeling, Kawasan Falls canyoneering with safety gear & guide, round-trip Cebu pickup, entrance fees, and local lunch.',
      actions: [
        { label: 'See Cebu Packages', scrollTo: 'cebu-packages' },
        { label: 'Inquire on Facebook ↗', href: FB_URL, external: true },
      ],
    };
  }

  if (/(island hop|mactan|nalusuan|hilutungan|caohagan|custom tour|heritage|city tour|magellan|sirao|temple of leah)/.test(q)) {
    return {
      text: 'We offer two popular city & island options:\n• Cebu City & Highlands Heritage Tour: ₱1,500 / person (6–8 hrs, private van from ₱3,800/group)\n• Mactan Island Hopping & Custom Cebu: ₱2,400 / person (Nalusuan, Hilutungan & Caohagan, or a custom land itinerary — group packages from ₱6,500).',
      actions: [
        { label: 'View All Packages', scrollTo: 'cebu-packages' },
        { label: 'Message on Facebook ↗', href: FB_URL, external: true },
      ],
    };
  }

  if (/(tour|package|itinerary|tourist|sightseeing|discover)/.test(q)) {
    return {
      text: 'Here are our Cebu Tourist Services packages & rates:\n• Cebu City & Highlands Heritage — ₱1,500/pax\n• Moalboal & Kawasan Canyoneering — ₱2,900/pax\n• Oslob Whale Shark & Tumalog Falls — ₱3,200/pax\n• Mactan Island Hopping & Custom Cebu — ₱2,400/pax\nGroup discounts are available for 4+ travelers!',
      actions: [
        { label: 'Jump to Packages & Prices', scrollTo: 'cebu-packages' },
        { label: 'Inquire on Facebook ↗', href: FB_URL, external: true },
      ],
    };
  }

  if (/(airport|seaport|transfer|pickup|pick-up|drop|van charter|charter|minivan)/.test(q)) {
    return {
      text: 'We arrange Cebu transfers and private charters:\n• Airport / Seaport Transfer (Cebu City – Mactan): from ₱900 one-way\n• Private Van Charter (10 hrs, with driver, up to 10 pax): from ₱4,500\nYou can also bundle transfers with a Horizon 101 condo stay or day tour.',
      actions: [
        { label: 'See Rates', scrollTo: 'cebu-packages' },
        { label: 'Inquire on Facebook ↗', href: FB_URL, external: true },
      ],
    };
  }

  if (/(car|suv|mpv|sedan|hatchback|wigo|vios|innova|self-drive|self drive|driver)/.test(q)) {
    return {
      text: 'Our Cebu car rental rates:\n• Compact City Hatchback (Self-drive, A/T) — ₱1,800 / day\n• Cebu Sedan Cruiser (Self-drive, A/T) — ₱2,200 / day\n• Family MPV Road Trip (7-seater, with driver) — ₱3,500 / day\nSend us your dates to confirm unit availability and pickup details.',
      actions: [
        { label: 'View Cebu Cars', service: 'cars', scrollTo: 'offers' },
        { label: 'Inquire on Facebook ↗', href: FB_URL, external: true },
      ],
    };
  }

  if (/(motor|scooter|bike|nmax|pcx|two wheel|125cc|155cc)/.test(q)) {
    return {
      text: 'Our Cebu motorcycle & scooter rental rates (automatic, 2 riders):\n• Easy City Scooter (125cc) — ₱500 / day\n• South Cebu on Two Wheels (125cc) — ₱550 / day\n• Coastal Explorer (155cc) — ₱750 / day\nMessage us on Facebook to confirm helmets and pickup timing.',
      actions: [
        { label: 'View Cebu Motorcycles', service: 'motorcycles', scrollTo: 'offers' },
        { label: 'Inquire on Facebook ↗', href: FB_URL, external: true },
      ],
    };
  }

  if (/(condo|horizon|mango|stay|room|studio|night|hotel|accommodation|unit)/.test(q)) {
    return {
      text: 'We offer Cebu City condominium stays at Horizon 101 along Mango Avenue! Rates start at ₱2,200 / night (Cozy City Escape), ₱3,200 / night (Weekend Stay), and ₱4,500 / night (Longer Cebu Escape). Ask us about stay + tour bundles too!',
      actions: [
        { label: 'View Condo Stays', service: 'condos', scrollTo: 'offers' },
        { label: 'Ask about Horizon 101 ↗', href: FB_URL, external: true },
      ],
    };
  }

  if (/(price|rate|cost|how much|budget|bundle|discount)/.test(q)) {
    return {
      text: 'Quick Cebu rate overview:\n• Motorcycles: ₱500–₱750 / day\n• Cars: ₱1,800–₱3,500 / day\n• Condo stays (Horizon 101): ₱2,200–₱4,500 / night\n• Cebu Tour Packages: ₱1,500–₱3,200 / person\n• Airport transfer: from ₱900 | Van charter (10 hrs): from ₱4,500',
      actions: [
        { label: 'Browse All Offers', service: 'all', scrollTo: 'offers' },
        { label: 'Cebu Packages', scrollTo: 'cebu-packages' },
      ],
    };
  }

  if (/(book|reserve|contact|phone|call|email|facebook|fb|message|address|where|location)/.test(q)) {
    return {
      text: 'Choose "Book now" on any offer to try the online booking demo. Select "Ask about this offer" to copy a pre-filled inquiry.\nFor real bookings and availability, contact our Cebu team:\n• Facebook: Impact Travel Asia\n• Phone: +63 969 058 9854\n• Email: impacttravelasia@gmail.com\n• Base: Mango Avenue (Horizon 101), Cebu City, Philippines',
      actions: [
        { label: 'Message on Facebook ↗', href: FB_URL, external: true },
        { label: 'Call +63 969 058 9854', href: 'tel:+639690589854' },
      ],
    };
  }

  if (/(bohol|siargao|palawan|outside cebu)/.test(q)) {
    return {
      text: 'All listed car rentals, motorcycle rentals, Horizon 101 condo stays, and tour packages are currently offered in Cebu. Message us on Facebook if you need help planning a custom Cebu trip or onward travel tips!',
      actions: [
        { label: 'See Cebu Services', service: 'all', scrollTo: 'offers' },
        { label: 'Message on Facebook ↗', href: FB_URL, external: true },
      ],
    };
  }

  return {
    text: 'I can help with Cebu car rentals (from ₱1,800/day), motorcycles (from ₱500/day), Horizon 101 condo stays (from ₱2,200/night), and Cebu tour packages (from ₱1,500/pax). Try tapping a quick topic below or message our team directly on Facebook!',
    actions: [
      { label: 'Cebu Tour Packages', scrollTo: 'cebu-packages' },
      { label: 'Message on Facebook ↗', href: FB_URL, external: true },
    ],
  };
}

function handleUserMessage(text) {
  const clean = text.trim();
  if (!clean) return;
  addMessage('user', clean);
  const typingRow = showTyping();
  const reply = getReply(clean);
  setTimeout(() => {
    typingRow.remove();
    addMessage('bot', reply.text, reply.actions);
  }, 420);
}

function initConversation() {
  messagesEl.replaceChildren();
  addMessage(
    'bot',
    'Hi there! Welcome to Impact Travel Asia in Cebu. Ask me about car rentals, scooters, Horizon 101 condos, or Cebu tour packages & prices — or tap a quick topic below.',
    [{ label: 'See Cebu Packages', scrollTo: 'cebu-packages' }]
  );
  initialized = true;
}

function setOpen(next) {
  isOpen = next;
  panel.classList.toggle('open', isOpen);
  panel.setAttribute('aria-hidden', String(!isOpen));
  toggle.setAttribute('aria-expanded', String(isOpen));
  toggle.classList.toggle('is-open', isOpen);
  if (isOpen) {
    if (!initialized) initConversation();
    setTimeout(() => input.focus(), 180);
  }
}

if (toggle && panel && form && input && messagesEl) {
  toggle.addEventListener('click', () => setOpen(!isOpen));
  closeBtn?.addEventListener('click', () => setOpen(false));
  resetBtn?.addEventListener('click', () => {
    initConversation();
    input.focus();
  });

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const val = input.value;
    input.value = '';
    handleUserMessage(val);
  });

  quickEl?.querySelectorAll('button[data-q]').forEach((btn) => {
    btn.addEventListener('click', () => handleUserMessage(btn.dataset.q || btn.textContent || ''));
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && isOpen) setOpen(false);
  });
}
