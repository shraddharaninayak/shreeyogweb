/**
 * Enquiry / site-visit dialog shared by all pages. `children` are the page's
 * <option>/<optgroup> list for the "Project of Interest" select.
 */
export default function EnquiryModal({ modal, selectRequired = false, children }) {
  const { isOpen, isVisit, success, submitting, errors, extraOption, submitLabel, heading, config } = modal;
  return (
    <div className={`enquiry-modal${isOpen ? ' open' : ''}`} id="enquiryModal" aria-hidden={!isOpen} role="dialog" aria-modal="true" aria-labelledby="modalHeading">
      <div className="enquiry-modal__backdrop" id="modalBackdrop" onClick={modal.close}></div>
      <div className="enquiry-modal__dialog">
        <button type="button" className="enquiry-modal__close" id="modalClose" aria-label="Close dialog" onClick={modal.close}>
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round">
            <line x1="18" y1="6" x2="6" y2="18"></line>
            <line x1="6" y1="6" x2="18" y2="18"></line>
          </svg>
        </button>
        <div className="enquiry-modal__header">
          <span className="enquiry-modal__brand-badge">
            SHREEYOG BUILDERS
          </span>
          <h3 className="enquiry-modal__title" id="modalHeading">
            {heading}
          </h3>
          <p className="enquiry-modal__subtitle">
            Connect directly with our dedicated property advisory team in Nashik.
          </p>
          <div className="enquiry-modal__tabs" role="tablist">
            <button type="button" className={`enquiry-modal__tab${isVisit ? '' : ' enquiry-modal__tab--active'}`} id="tabEnquiry" role="tab" aria-selected={!isVisit} onClick={() => modal.setMode('enquiry')}>
              {" General Enquiry "}
            </button>
            <button type="button" className={`enquiry-modal__tab${isVisit ? ' enquiry-modal__tab--active' : ''}`} id="tabSiteVisit" role="tab" aria-selected={isVisit} onClick={() => modal.setMode('visit')}>
              {" Book a Site Visit "}
            </button>
          </div>
        </div>
        <form className="enquiry-modal__form" id="enquiryForm" noValidate ref={modal.formRef} onSubmit={modal.submit}>
          <input type="hidden" name="enquiry_type" id="enquiryTypeInput" value={isVisit ? config.visitType : 'General Enquiry'} readOnly />
          <div className="form-row">
            <div className="form-group">
              <label htmlFor="leadName">
                {"Full Name "}
                <span className="required">
                  *
                </span>
              </label>
              <input type="text" id="leadName" name="name" placeholder="Enter your full name" required ref={modal.nameRef} />
              <span className="form-error" id="nameError">{errors.name}</span>
            </div>
            <div className="form-group">
              <label htmlFor="leadPhone">
                {"Phone Number "}
                <span className="required">
                  *
                </span>
              </label>
              <input type="tel" id="leadPhone" name="phone" placeholder="+91 98765 43210" required />
              <span className="form-error" id="phoneError">{errors.phone}</span>
            </div>
          </div>
          <div className="form-row">
            <div className="form-group">
              <label htmlFor="leadEmail">
                Email Address
              </label>
              <input type="email" id="leadEmail" name="email" placeholder="name@example.com" />
            </div>
            <div className="form-group">
              <label htmlFor="leadProject">
                Project of Interest
              </label>
              <select id="leadProject" name="project" required={selectRequired} ref={modal.selectRef}>
                {children}
                {extraOption && <option value={extraOption}>{extraOption}</option>}
              </select>
            </div>
          </div>
          <div className="form-group" id="visitDateGroup" style={{ display: isVisit ? 'block' : 'none' }}>
            <label htmlFor="leadVisitDate">
              {"Preferred Date & Time "}
              <span className="required">
                *
              </span>
            </label>
            <input type="datetime-local" id="leadVisitDate" name="visit_date" required={isVisit} />
            <span className="form-error" id="dateError">{errors.date}</span>
          </div>
          <div className="form-group">
            <label htmlFor="leadMessage">
              Message / Specific Requirements
            </label>
            <textarea id="leadMessage" name="message" rows="3" placeholder="Tell us what you are looking for (e.g. 2 BHK or 3 BHK, budget, preferred visit slot)..." />
          </div>
          <div className="enquiry-modal__actions">
            <button type="submit" className="enquiry-modal__submit-btn" id="submitEnquiryBtn" disabled={submitting} style={{ display: success ? 'none' : 'inline-flex' }}>
              <span>
                {submitLabel}
              </span>
              <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <polyline points="9 18 15 12 9 6"></polyline>
              </svg>
            </button>
          </div>
          <div className="enquiry-modal__direct">
            <span className="enquiry-modal__direct-label">
              Direct Advisory:
            </span>
            <a href="tel:+919422514151" className="enquiry-modal__phone-link" aria-label="Call +91 9422514151">
              <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
                <path d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07A19.5 19.5 0 013.43 9.5a19.79 19.79 0 01-3.07-8.67A2 2 0 012.18 1h3a2 2 0 012 1.72c.127.96.361 1.903.7 2.81a2 2 0 01-.45 2.11L6.91 8.09a16 16 0 006 6l.82-.82a2 2 0 012.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0122 16.92z"></path>
              </svg>
              <span>
                +91 9422514151
              </span>
            </a>
          </div>
          <div className="enquiry-modal__success" id="enquirySuccess" style={{ display: success ? 'block' : 'none' }}>
            <div className="enquiry-modal__success-icon">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"></path>
                <polyline points="22 4 12 14.01 9 11.01"></polyline>
              </svg>
            </div>
            <h4>
              Thank You for Reaching Out
            </h4>
            <p>
              Your request has been successfully recorded. Our property consultant will contact you promptly.
            </p>
          </div>
        </form>
      </div>
    </div>
  );
}
