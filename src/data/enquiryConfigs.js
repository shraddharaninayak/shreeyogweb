/**
 * Per-page enquiry-modal behaviour (see hooks/useEnquiryModal.js). The original
 * pages differed slightly in wording, validation and timings; kept as-is.
 */
export const HOME_ENQUIRY = {
  visitType: 'Book a Site Visit',
  submitLabels: { enquiry: 'Submit Request', visit: 'Confirm Site Visit Request' },
  sendingLabel: 'Sending...',
  sendDelay: 600,
  messages: { name: 'Please enter your full name.', phone: 'Please provide a valid phone number.' },
  phoneRule: 'min8',
  closeAfterMs: 3500,
  focusDelay: 120,
};

export const ABOUT_ENQUIRY = {
  visitType: 'Book a Site Visit',
  submitLabels: { enquiry: 'Submit Request', visit: 'Submit Request' },
  sendingLabel: null,
  sendDelay: 0,
  messages: {
    name: 'Please enter your full name.',
    phone: 'Please enter a valid 10-digit phone number.',
    date: 'Please select a preferred date & time.',
  },
  phoneRule: 'digits10',
  validateDate: true,
  closeAfterMs: null,
  resetFormDelay: 600,
  resetOnOpen: true,
  focusDelay: 100,
};

export const GALLERY_ENQUIRY = {
  visitType: 'Site Visit',
  submitLabels: { enquiry: 'Submit Request', visit: 'Submit Request' },
  sendingLabel: 'Sending...',
  sendDelay: 600,
  messages: { name: 'Please enter your name', phone: 'Please enter a valid phone number' },
  phoneRule: 'min8',
  closeAfterMs: 3200,
  resetOnClose: true,
  focusDelay: 150,
};

export const PROJECTS_ENQUIRY = {
  visitType: 'Book a Site Visit',
  submitLabels: { enquiry: 'Submit Request', visit: 'Submit Request' },
  fixedHeading: true,
  sendingLabel: 'Sending...',
  sendDelay: 600,
  messages: {
    name: 'Please enter your full name',
    phone: 'Please enter a valid phone number',
    date: 'Please select your preferred visit date and time',
  },
  phoneRule: 'min8',
  validateDate: true,
  closeAfterMs: 3200,
  resetOnClose: true,
  fuzzyPreselect: true,
  focusDelay: 150,
};
