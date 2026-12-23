import React, { useState } from 'react'
import './Contact.css'
import HudButton from '../ui/HudButton'
import theme_pattern from '../../assets/theme_pattern.svg'
import SocialLinks from '../ui/SocialLinks'
import mail_icon from '../../assets/mail_icon.svg'
import location_icon from '../../assets/location_icon.svg'
import call_icon from '../../assets/call_icon.svg'

const Contact = () => {
  const [status, setStatus] = useState('idle'); // idle | submitting | success | error
  const [errorMsg, setErrorMsg] = useState('');

  const onSubmit = async (event) => {
    event.preventDefault();
    const form = event.target;
    const formData = new FormData(form);
    const object = Object.fromEntries(formData);
    const json = JSON.stringify(object);

    setStatus('submitting');
    setErrorMsg('');

    try {
      const res = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json"
        },
        body: json
      }).then((res) => res.json());

      if (res.success) {
        setStatus('success');
        form.reset();
      } else {
        setStatus('error');
        setErrorMsg(res.message || 'Something went wrong. Please try again.');
      }
    } catch (err) {
      setStatus('error');
      setErrorMsg('Could not send your message. Check your connection and try again.');
    }
  };


  return (
    <div id='contact' className='contact'>
      <div className="contact-bg" aria-hidden="true" />
      <div className="title-box contact-head">
        <span className="contact-tag">// 03 - OPEN_CHANNEL</span>
        <h1>
          <span className="contact-h-light">GET IN</span>{" "}
          <span className="contact-h-neon" data-text="TOUCH">TOUCH</span>
        </h1>
        <img src={theme_pattern} alt="" />
      </div>
      <div className="contact-section">
        <div className="contact-left">
            <h2 className="contact-lets">&gt; LET'S_TALK<span className="contact-cursor">_</span></h2>
            <p>I'm currently available to take on new projects, so feel free to send me a message about anything that you want me to work on. You can contact anytime.</p>
            <div className="contact-details">
                <div className="contact-detail">
                    <img src={mail_icon} alt="" /> <p><a className="contact-mail" href="mailto:shyamalfred@gmail.com">shyamalfred@gmail.com</a></p>
                </div>
                <div className="contact-detail">
                    <img src={call_icon} alt="" /> <p>+91 8891581416</p>
                </div>
                <div className="contact-detail">
                    <img src={location_icon} alt="" /> <p>Aluva, Ernakulam</p>
                </div>
            </div>
            <SocialLinks className="contact-socials" />
        </div>
        <form onSubmit={onSubmit} className="contact-right">
        <input type="hidden" name="access_key" value="48f93888-7ed5-42a0-9deb-4cbd117f98d7"/>
            <label htmlFor="contact-name">&gt; USER_NAME</label>
            <input id="contact-name" type="text" placeholder='Enter your name' name='name' required minLength={2} disabled={status === 'submitting'} />
            <label htmlFor="contact-email">&gt; USER_EMAIL</label>
            <input id="contact-email" type="email" placeholder='Enter your email' name='email' required disabled={status === 'submitting'} />
            <label htmlFor="contact-message">&gt; MESSAGE_PAYLOAD</label>
            <textarea id="contact-message" name="message" rows="8" placeholder='Enter your message' required minLength={10} disabled={status === 'submitting'}></textarea>

            <HudButton
              label={status === 'submitting' ? 'Transmitting…' : 'Transmit'}
              type="submit"
              disabled={status === 'submitting'}
            />

            <div className="contact-status" role="status" aria-live="polite">
              {status === 'success' && (
                <p className="contact-status--success">
                  Message sent. I&apos;ll reply within 24h.
                </p>
              )}
              {status === 'error' && (
                <p className="contact-status--error">{errorMsg}</p>
              )}
            </div>
        </form>
      </div>
    </div>
  )
}

export default Contact
