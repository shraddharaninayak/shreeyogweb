import { useCallback, useEffect, useRef, useState } from 'react';
import useBodyScrollLock from './useBodyScrollLock';
import useEscapeKey from './useEscapeKey';

/**
 * Enquiry / site-visit modal controller. Each original page shipped its own copy
 * of this logic with small differences (messages, validation rules, timings…);
 * they are captured in `config`:
 *
 *  visitType        value of the hidden enquiry_type field in site-visit mode
 *  submitLabels     { enquiry, visit } – submit button label per mode
 *  sendingLabel     label while "sending" (null = no sending state)
 *  sendDelay        ms before the simulated send completes (0 = immediate)
 *  messages         { name, phone, date } validation messages
 *  phoneRule        'min8' (length >= 8) | 'digits10'
 *  validateDate     require the date in site-visit mode
 *  closeAfterMs     auto-close after success (null = stay open)
 *  resetFormDelay   ms before form.reset() after success (0 = immediately)
 *  resetOnOpen      reset form + errors whenever the modal opens
 *  resetOnClose     clear success/sending state when the modal closes
 *  fuzzyPreselect   fuzzy project matching when opened for a given project
 *  focusDelay       ms before the name field is focused on open
 *  fixedHeading     keep the "Schedule Your Consultation" heading in site-visit mode
 *
 * The site has no backend: a successful submit only simulates a send (as in the
 * last committed version of the original pages).
 */
export default function useEnquiryModal(config, { onClose } = {}) {
  const [isOpen, setIsOpen] = useState(false);
  const [mode, setMode] = useState('enquiry');
  const [success, setSuccess] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [errors, setErrors] = useState({});
  const [extraOption, setExtraOption] = useState(null);
  const formRef = useRef(null);
  const selectRef = useRef(null);
  const nameRef = useRef(null);
  const timers = useRef([]);

  const later = (fn, ms) => { timers.current.push(setTimeout(fn, ms)); };
  useEffect(() => () => timers.current.forEach(clearTimeout), []);

  useBodyScrollLock(isOpen);

  const isVisit = mode === 'visit';

  const close = useCallback(() => {
    setIsOpen(false);
    if (config.resetOnClose) {
      setSuccess(false);
      setSubmitting(false);
    }
    if (onClose) onClose();
  }, [config.resetOnClose, onClose]);
  useEscapeKey(close);

  const preselect = useCallback((projectName) => {
    const select = selectRef.current;
    if (!projectName || !select) return;
    const clean = (s) => s.toLowerCase().replace(/[^a-z0-9]/g, '');
    const target = config.fuzzyPreselect ? clean(projectName) : projectName.toLowerCase();
    let found = false;
    for (let i = 0; i < select.options.length; i++) {
      const optText = config.fuzzyPreselect ? clean(select.options[i].text) : select.options[i].text.toLowerCase();
      const optVal = clean(select.options[i].value);
      const hit = config.fuzzyPreselect
        ? optText.includes(target) || optVal.includes(target)
          || (target.length > 5 && (optText.includes(target.slice(0, 8)) || optVal.includes(target.slice(0, 8))))
        : optText.includes(target);
      if (hit) { select.selectedIndex = i; found = true; break; }
    }
    if (!found) setExtraOption(projectName);
  }, [config.fuzzyPreselect]);

  // The "not found" option is rendered by React, so select it once it exists.
  useEffect(() => {
    if (extraOption && selectRef.current) selectRef.current.value = extraOption;
  }, [extraOption]);

  const open = useCallback((nextMode = 'enquiry', projectName) => {
    const visit = nextMode === 'visit' || nextMode === 'site-visit';
    setMode(visit ? 'visit' : 'enquiry');
    setSuccess(false);
    setSubmitting(false);
    if (config.resetOnOpen) {
      formRef.current?.reset();
      setErrors({});
    }
    setIsOpen(true);
    if (projectName) later(() => preselect(projectName), 0);
    later(() => nameRef.current?.focus(), config.focusDelay);
  }, [config.resetOnOpen, config.focusDelay, preselect]);

  const submit = (e) => {
    e.preventDefault();
    const form = formRef.current;
    const name = form.elements.name.value.trim();
    const phone = form.elements.phone.value.trim();
    const next = {};
    if (!name) next.name = config.messages.name;
    const phoneBad = config.phoneRule === 'digits10'
      ? !phone || phone.replace(/\D/g, '').length < 10
      : !phone || phone.length < 8;
    if (phoneBad) next.phone = config.messages.phone;
    if (config.validateDate && isVisit && !form.elements.visit_date.value) next.date = config.messages.date;
    setErrors(next);
    if (Object.keys(next).length) return;

    const finish = () => {
      setSuccess(true);
      if (config.resetFormDelay) later(() => form.reset(), config.resetFormDelay);
      else form.reset();
      if (config.closeAfterMs != null) {
        later(() => { close(); setSubmitting(false); }, config.closeAfterMs);
      }
    };

    if (config.sendDelay) {
      setSubmitting(true);
      later(finish, config.sendDelay);
    } else {
      finish();
    }
  };

  const submitLabel = submitting && config.sendingLabel
    ? config.sendingLabel
    : config.submitLabels[mode];

  return {
    config, isOpen, mode, isVisit, success, submitting, errors, extraOption, submitLabel,
    formRef, selectRef, nameRef,
    open, close, submit, setMode,
    heading: isVisit && !config.fixedHeading ? 'Book a Private Site Visit' : 'Schedule Your Consultation',
  };
}
