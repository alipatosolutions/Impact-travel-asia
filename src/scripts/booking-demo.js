const byId = (id) => document.getElementById(id);

const dialog = byId('booking-dialog');
const form = byId('reservation-form');
const start = byId('reservation-start');
const end = byId('reservation-end');
const travelers = byId('reservation-travelers');
const travelerNote = byId('reservation-traveler-note');
const name = byId('reservation-name');
const email = byId('reservation-email');
const dates = byId('reservation-summary-dates');
const rate = byId('reservation-rate');
const total = byId('reservation-total');
const steps = dialog.querySelectorAll('[data-booking-step]');
const panels = {
  details: form,
  review: byId('reservation-review'),
  complete: byId('reservation-complete'),
};

const dateFormat = new Intl.DateTimeFormat('en-PH', { dateStyle: 'medium', timeZone: 'UTC' });
const dayInMilliseconds = 86_400_000;
const formatUnits = (count, unit) => `${count} ${unit}${count === 1 ? '' : 's'}`;
export const formatPeso = (amount) => `₱${amount.toLocaleString('en-PH')}`;

let offer;
let onInquiry;

function showStep(step) {
  for (const [key, panel] of Object.entries(panels)) panel.hidden = key !== step;
  for (const marker of steps) {
    if (marker.dataset.bookingStep === step) marker.setAttribute('aria-current', 'step');
    else marker.removeAttribute('aria-current');
  }
  dates.hidden = step !== 'complete';
  dialog.scrollTop = 0;
}

function describeDates() {
  const from = dateFormat.format(start.valueAsDate);
  return end.disabled ? from : `${from} – ${dateFormat.format(end.valueAsDate)}`;
}

function updateEstimate() {
  const hasDates = start.validity.valid && end.validity.valid;
  const duration = (end.valueAsNumber - start.valueAsNumber) / dayInMilliseconds;
  let quantity;
  if (offer.unit === 'person' && travelers.validity.valid) quantity = travelers.valueAsNumber;
  if (offer.unit === 'night' && hasDates) quantity = duration;
  if (offer.unit === 'day' && hasDates) quantity = Math.max(1, duration);

  const unit = offer.unit === 'person' ? 'traveler' : offer.unit;
  rate.textContent = quantity
    ? `${formatPeso(offer.price)} × ${formatUnits(quantity, unit)}`
    : `${formatPeso(offer.price)} / ${offer.unit}`;
  total.textContent = quantity ? formatPeso(offer.price * quantity) : '—';
}

function updateEndDate() {
  const earliest = start.validity.valid ? start.valueAsDate : new Date(`${start.min}T00:00:00Z`);
  if (offer.unit === 'night') earliest.setUTCDate(earliest.getUTCDate() + 1);
  end.min = earliest.toISOString().slice(0, 10);
}

export function openBooking(selectedOffer, trip, inquire) {
  offer = selectedOffer;
  onInquiry = inquire;
  const isTour = offer.unit === 'person';
  const isStay = offer.unit === 'night';
  const minTravelers = offer.minTravelers ?? 1;

  form.reset();
  byId('reservation-image').src = offer.image;
  byId('reservation-location').textContent = offer.location;
  byId('reservation-offer').textContent = offer.title;
  byId('reservation-meta').textContent = offer.description;
  byId('reservation-start-label').textContent = isTour ? 'Tour date' : isStay ? 'Check-in' : 'Pickup date';
  byId('reservation-end-label').textContent = isStay ? 'Check-out' : 'Return date';
  byId('reservation-end-field').hidden = isTour;
  travelerNote.hidden = minTravelers === 1;
  travelerNote.textContent = minTravelers > 1 ? `Minimum of ${minTravelers} travelers for this tour.` : '';
  end.disabled = isTour;
  start.min = trip.earliestDate;
  start.value = trip.startDate;
  if (!start.validity.valid) start.value = '';
  updateEndDate();
  end.value = isTour ? '' : trip.endDate;
  if (!end.validity.valid) end.value = '';
  travelers.min = minTravelers;
  travelers.value = Math.max(minTravelers, trip.travelers);

  showStep('details');
  updateEstimate();
  dialog.showModal();
}

form.addEventListener('input', (event) => {
  if (event.target === start) updateEndDate();
  if (event.target === start || event.target === end || event.target === travelers) updateEstimate();
});

form.addEventListener('submit', (event) => {
  event.preventDefault();
  const travelDates = describeDates();
  byId('reservation-review-dates').textContent = travelDates;
  byId('reservation-review-travelers').textContent = formatUnits(travelers.valueAsNumber, 'traveler');
  byId('reservation-review-name').textContent = name.value.trim();
  byId('reservation-review-email').textContent = email.value.trim();
  dates.textContent = `${travelDates} · ${formatUnits(travelers.valueAsNumber, 'traveler')}`;
  showStep('review');
  panels.review.querySelector('h3').focus({ preventScroll: true });
});

byId('reservation-edit').addEventListener('click', () => {
  showStep('details');
  start.focus({ preventScroll: true });
});

byId('reservation-confirm').addEventListener('click', () => {
  showStep('complete');
  panels.complete.querySelector('h3').focus({ preventScroll: true });
});

byId('reservation-inquiry').addEventListener('click', () => {
  const trip = {
    startDate: start.validity.valid ? start.value : '',
    endDate: !end.disabled && end.validity.valid ? end.value : '',
    travelers: travelers.validity.valid ? formatUnits(travelers.valueAsNumber, 'traveler') : '',
  };
  dialog.close();
  onInquiry(trip);
});

dialog.querySelectorAll('[data-close-booking]').forEach((button) => {
  button.addEventListener('click', () => dialog.close());
});

dialog.addEventListener('click', (event) => {
  if (event.target !== dialog) return;
  const { left, right, top, bottom } = dialog.getBoundingClientRect();
  if (event.clientX < left || event.clientX > right || event.clientY < top || event.clientY > bottom) dialog.close();
});

dialog.addEventListener('close', () => {
  form.reset();
  byId('reservation-review-name').textContent = '';
  byId('reservation-review-email').textContent = '';
});
