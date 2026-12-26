import {useDesktopMotion} from './desktop';
import {useRef, useState} from 'react';
import {links, useLocale} from './settings';

const recipient = links.email.slice('mailto:'.length);
const provider = 'https://formsubmit.co/';

const copy = {
  ko: {
    title: '새로운 프로젝트를\n함께 만들어가요.',
    intro: '디자인부터 구현까지, 함께 고민합니다.',
    start: '문의 작성하기',
    note: '2027년 2월부로 계원예술대학 졸업합니다.\n문의 주시면 바로 답장해드리겠습니다.',
    practice: '작업 분야', skills: 'UI·UX 디자인 / 웹 디자인 · 구현', phone: '연락처', social: '소셜',
    heading: '프로젝트 문의', name: '이름', email: '회신 이메일',
    nameHint: '이름을 입력해 주세요', emailHint: 'name@example.com',
    scope: '작업 분야', optional: '선택 · 복수 선택 가능',
    services: ['UI/UX 디자인', '웹 디자인', '웹 개발', '브랜딩', '기타'],
    message: '문의 내용', messageHint: '프로젝트의 목표와 필요한 작업, 희망 일정을 알려주세요.',
    send: '보내기', sending: '보내는 중…',
    hint: '입력한 내용은 FormSubmit을 통해 이메일로 전달됩니다.',
    sent: '문의가 접수되었습니다. 남겨주신 이메일로 답변드릴게요.',
    failed: '전송을 확인하지 못했습니다. 잠시 후 다시 시도하거나 ' + recipient + '으로 문의해 주세요.',
    errors: {name: '이름을 입력해 주세요.', email: '올바른 이메일 주소를 입력해 주세요.', message: '문의 내용을 입력해 주세요.'},
  },
  en: {
    title: 'Let’s build a new\nproject together.',
    intro: 'From design to implementation, together.',
    start: 'Start an inquiry',
    note: 'I graduate from Kaywon University of Art & Design in February 2027.\nSend me a message and I’ll get back to you.',
    practice: 'Practice', skills: 'UI/UX design / Web design & development', phone: 'Contact', social: 'Social',
    heading: 'Project inquiry', name: 'Name', email: 'Email address',
    nameHint: 'Your name', emailHint: 'name@example.com',
    scope: 'Services', optional: 'Optional · Select all that apply',
    services: ['UI/UX design', 'Web design', 'Web development', 'Branding', 'Other'],
    message: 'Project details', messageHint: 'Tell me about your goals, the work you need and your timeline.',
    send: 'Send inquiry', sending: 'Sending…',
    hint: 'Your inquiry is sent by email via FormSubmit.',
    sent: 'Thanks for your inquiry. I’ll reply by email.',
    failed: 'Delivery could not be confirmed. Please retry later or email ' + recipient + '.',
    errors: {name: 'Enter your name.', email: 'Enter a valid email address.', message: 'Enter your project details.'},
  },
};

function InquiryForm({t}) {
  const [errors, setErrors] = useState([]);
  const [status, setStatus] = useState('hint');
  const inFlight = useRef(false);
  const desktop = useDesktopMotion();
  const sending = status === 'sending';

  async function submit(event) {
    event.preventDefault();
    if (inFlight.current) return;
    const form = event.currentTarget;
    const data = new FormData(form);
    const invalid = ['name', 'email', 'message'].filter(key =>
      !data.get(key).trim() || !form.elements.namedItem(key).validity.valid
    );
    setErrors(invalid);
    if (invalid.length) {
      form.elements.namedItem(invalid[0]).focus();
      return;
    }
    if (data.get('_honey')) return;
    const services = data.getAll('service');
    data.delete('service');
    if (services.length) data.set('services', services.join(', '));
    for (const key of ['name', 'email', 'message']) data.set(key, data.get(key).trim());

    inFlight.current = true;
    setStatus('sending');
    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), 80000);
    try {
      const response = await fetch(provider + 'ajax/' + recipient, {
        method: 'POST', body: data, headers: {Accept: 'application/json'},
        signal: controller.signal,
      });
      if (!response.ok) throw new Error('Submission failed');
      const result = await response.json();
      if (result.success !== true && result.success !== 'true') throw new Error('Not accepted');
      form.reset();
      setStatus('sent');
    } catch {
      // The provider may have received a timed-out request. Never retry automatically.
      setStatus('failed');
    } finally {
      clearTimeout(timeout);
      inFlight.current = false;
    }
  }

  function edit(event) {
    if (status !== 'hint') setStatus('hint');
    const field = event.target.name;
    if (errors.includes(field)) setErrors(errors.filter(key => key !== field));
  }

  function field(key, props) {
    const invalid = errors.includes(key);
    const Control = key === 'message' ? 'textarea' : 'input';
    return <label className="inquiry-field">
      {t[key]}
      <Control {...props} name={key} required readOnly={sending} aria-invalid={invalid}
        aria-describedby={invalid ? key + '-error' : undefined}/>
      {invalid && <span className="inquiry-error" role="alert" id={key + '-error'}>{t.errors[key]}</span>}
    </label>;
  }

  return <form className="contact-form" aria-labelledby="inquiry-title" method="post" action={provider + recipient}
    ref={form => { if (form) form.noValidate = true; }} onSubmit={submit} onChange={edit}>
    <input type="hidden" name="_subject" value="NAMS ARCHIVE | 프로젝트 문의"/>
    <input type="hidden" name="_template" value="table"/>
    <input type="text" name="_honey" hidden tabIndex={-1} autoComplete="off"/>
    <h2 id="inquiry-title">{t.heading}</h2>
    <div className="inquiry-details">
      {field('name', {id:'inquiry-name', autoComplete:'name', maxLength:80, placeholder:t.nameHint})}
      {field('email', {type:'email', autoComplete:'email', maxLength:254, placeholder:t.emailHint})}
    </div>
    <fieldset disabled={sending}>
      <legend>{t.scope} <span>{t.optional}</span></legend>
      <div className="inquiry-options">
        {t.services.map((label,index) => <label key={index}>
          <input className="sr-only" type="checkbox" name="service" value={label}/>
          <span>{label}</span>
        </label>)}
      </div>
    </fieldset>
    {field('message', {rows:4, maxLength:4000, placeholder:t.messageHint})}
    <div className="inquiry-actions">
      <p role="status" data-state={status}>{t[status]}</p>
      <button type="submit" disabled={sending}>{sending ? t.sending : t.send}<span aria-hidden="true" className={desktop && status==='sent'?'sent':undefined}>{desktop ? <i>{status==='sent'?'✓':'↗'}</i> : '↗'}</span></button>
    </div>
  </form>;
}

export function Contact() {
  const {locale} = useLocale();
  const t = copy[locale];
  return <main className="contact" id="main-content" tabIndex="-1">
    <section className="contact-intro">
      <h1>{t.title}</h1>
      <p>{t.intro}</p>
      <a className="email-cta" href="#inquiry-name">{t.start}</a>
      <small>{t.note}</small>
    </section>
    <InquiryForm t={t}/>
    <dl>
      <div><dt>{t.practice}</dt><dd>{t.skills}</dd></div>
      <div><dt>{t.phone}</dt><dd><a href={links.phone}>010-5177-8426</a></dd></div>
      <div><dt>{t.social}</dt><dd>
        <a href={links.behance} target="_blank" rel="noreferrer">Behance</a>
        <a href={links.instagram} target="_blank" rel="noreferrer">Instagram</a>
      </dd></div>
    </dl>
  </main>;
}
