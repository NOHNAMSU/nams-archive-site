import {useState} from 'react';
import {links, useLocale} from './settings';

const copy = {
  ko: {
    title: '새로운 프로젝트를\n함께 만들어가요.',
    intro: '디자인부터 구현까지, 함께 고민합니다.',
    email: '이메일로 문의',
    note: '2027년 2월부로 계원예술대학 졸업합니다.\n문의 주시면 바로 답장해드리겠습니다.',
    practice: '작업 분야', skills: 'UI·UX 디자인 / 웹 디자인 · 구현', phone: '연락처', social: '소셜',
    heading: '프로젝트 문의', name: '이름', reply: '회신 이메일',
    nameHint: '이름을 입력해 주세요', emailHint: 'name@example.com',
    scope: '작업 분야', optional: '선택 · 복수 선택 가능',
    services: ['UI/UX 디자인', '웹 디자인', '웹 개발', '브랜딩', '기타'],
    message: '문의 내용', messageHint: '프로젝트의 목표와 필요한 작업, 희망 일정을 알려주세요.',
    send: '메일 작성하기', hint: '메일 앱에서 내용을 확인하고 보내주세요.',
    fallback: '메일 앱이 열리지 않으면 아래 주소로 보내주세요.',
    copy: '내용 복사', copied: '복사 완료', manual: '아래 내용을 선택해 복사해 주세요.',
    errors: {name: '이름을 입력해 주세요.', reply: '올바른 이메일 주소를 입력해 주세요.', message: '문의 내용을 입력해 주세요.'},
  },
  en: {
    title: 'Let’s build a new\nproject together.',
    intro: 'From design to implementation, together.',
    email: 'Send an email',
    note: 'I graduate from Kaywon University of Art & Design in February 2027.\nSend me a message and I’ll get back to you.',
    practice: 'Practice', skills: 'UI/UX design / Web design & development', phone: 'Contact', social: 'Social',
    heading: 'Project inquiry', name: 'Name', reply: 'Email address',
    nameHint: 'Your name', emailHint: 'name@example.com',
    scope: 'Services', optional: 'Optional · Select all that apply',
    services: ['UI/UX design', 'Web design', 'Web development', 'Branding', 'Other'],
    message: 'Project details', messageHint: 'Tell me about your goals, the work you need and your timeline.',
    send: 'Compose email', hint: 'Review and send your message in your email app.',
    fallback: 'If your email app didn’t open, send your message to this address.',
    copy: 'Copy message', copied: 'Copied', manual: 'Select and copy the message below.',
    errors: {name: 'Enter your name.', reply: 'Enter a valid email address.', message: 'Enter your project details.'},
  },
};

function InquiryForm({t}) {
  const [errors, setErrors] = useState([]);
  const [draft, setDraft] = useState('');
  const [copyStatus, setCopyStatus] = useState('copy');

  function submit(event) {
    event.preventDefault();
    const form = event.currentTarget;
    const data = new FormData(form);
    const invalid = ['name', 'reply', 'message'].filter(key =>
      !data.get(key).trim() || !form.elements.namedItem(key).validity.valid
    );
    setErrors(invalid);
    if (invalid.length) {
      form.elements.namedItem(invalid[0]).focus();
      return;
    }
    const name = data.get('name').trim();
    const services = data.getAll('service').map(index => t.services[index]);
    const subject = '[' + t.heading + '] ' + name;
    const body = [
      t.name + ' · ' + name,
      t.reply + ' · ' + data.get('reply').trim(),
      ...(services.length ? [t.scope + ' · ' + services.join(', ')] : []),
      '', data.get('message').trim(),
    ].join('\n');
    setDraft(body);
    setCopyStatus('copy');
    window.location.href = links.email + '?subject=' + encodeURIComponent(subject) +
      '&body=' + encodeURIComponent(body.replaceAll('\n', '\r\n'));
  }

  function edit(event) {
    if (draft) setDraft('');
    const field = event.target.name;
    if (errors.includes(field)) setErrors(errors.filter(key => key !== field));
  }

  async function copyDraft() {
    try {
      await navigator.clipboard.writeText(draft);
      setCopyStatus('copied');
    } catch {
      setCopyStatus('manual');
    }
  }

  function field(key, props) {
    const invalid = errors.includes(key);
    const Control = key === 'message' ? 'textarea' : 'input';
    return <label className="inquiry-field">
      {t[key]}
      <Control {...props} name={key} required aria-invalid={invalid}
        aria-describedby={invalid ? key + '-error' : undefined}/>
      {invalid && <span className="inquiry-error" role="alert" id={key + '-error'}>{t.errors[key]}</span>}
    </label>;
  }

  return <form className="contact-form" aria-labelledby="inquiry-title" method="post" action={links.email}
    encType="text/plain" noValidate onSubmit={submit} onChange={edit}>
    <h2 id="inquiry-title">{t.heading}</h2>
    <div className="inquiry-details">
      {field('name', {autoComplete:'name', maxLength:80, placeholder:t.nameHint})}
      {field('reply', {type:'email', autoComplete:'email', maxLength:254, placeholder:t.emailHint})}
    </div>
    <fieldset>
      <legend>{t.scope} <span>{t.optional}</span></legend>
      <div className="inquiry-options">
        {t.services.map((label,index) => <label key={index}>
          <input className="sr-only" type="checkbox" name="service" value={index}/>
          <span>{label}</span>
        </label>)}
      </div>
    </fieldset>
    {field('message', {rows:4, placeholder:t.messageHint})}
    <div className="inquiry-actions">
      <p>{t.hint}</p>
      <button type="submit">{t.send}<span aria-hidden="true">↗</span></button>
    </div>
    {draft && <div className="inquiry-fallback" role="status">
      <p>{t.fallback} <a href={links.email}>{links.email.slice(7)}</a></p>
      {copyStatus === 'manual' ? <label>{t.manual}<textarea readOnly value={draft} onFocus={e => e.target.select()}/></label> :
        <button type="button" onClick={copyDraft}>{t[copyStatus]}</button>}
    </div>}
  </form>;
}

export function Contact() {
  const {locale} = useLocale();
  const t = copy[locale];
  return <main className="contact" id="main-content" tabIndex="-1">
    <section className="contact-intro">
      <h1>{t.title}</h1>
      <p>{t.intro}</p>
      <a className="email-cta" href={links.email}>{t.email}</a>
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
