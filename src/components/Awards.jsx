import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { ArrowLeft, ArrowRight, ArrowUpRight, Award, FolderOpen, Star, X, ZoomIn, ZoomOut } from 'lucide-react';
import { asset } from '../asset';
import { certificates } from '../awards';
import './awards.css';

const count = certificates.length;
const serial = index => String(index + 1).padStart(2, '0');

function Original({ item }) {
  const paper = useRef(null);
  const [zoom, setZoom] = useState(false);
  const [status, setStatus] = useState('loading');
  const title = [item.work, item.label, item.prize].join(' · ');
  const ZoomIcon = zoom ? ZoomOut : ZoomIn;

  useLayoutEffect(() => {
    if (!zoom) return;
    const el = paper.current;
    el.scrollLeft = (el.scrollWidth - el.clientWidth) / 2;
    el.scrollTop = (el.scrollHeight - el.clientHeight) / 2;
  }, [zoom]);

  return <div className="award-preview">
    {status === 'error' ? (
      <button className="award-retry" onClick={() => setStatus('loading')}>证书加载失败，点击重试</button>
    ) : (
      <div className="award-paper" ref={paper}>
        {status === 'loading' && <span role="status">正在加载证书…</span>}
        <button className={zoom ? 'is-zoomed' : ''} onClick={() => setZoom(!zoom)}
          aria-label={zoom ? '缩小证书' : '放大证书'} disabled={status !== 'ready'}>
          <img src={asset('/awards/' + item.id + '.png')} alt={title + '获奖证书'}
            onLoad={() => setStatus('ready')} onError={() => setStatus('error')} />
          <ZoomIcon size={20} aria-hidden="true" />
        </button>
      </div>
    )}
  </div>;
}

function CertificateViewer({ onDismiss }) {
  const dialog = useRef(null);
  const current = useRef(null);
  const returnY = useRef(0);
  const [index, select] = useState(0);
  const item = certificates[index];
  const step = delta => select(i => (i + delta + count) % count);

  useLayoutEffect(() => {
    const el = dialog.current;
    if (!el.open) {
      returnY.current = window.scrollY;
      el.showModal();
    }
  }, []);

  useEffect(() => {
    // Only scroll the index, never its sticky parent or the page below the dialog.
    const row = current.current;
    const list = row.parentElement;
    const bounds = list.getBoundingClientRect();
    const { top, bottom } = row.getBoundingClientRect();
    if (top < bounds.top) list.scrollTop += top - bounds.top;
    else if (bottom > bounds.bottom) list.scrollTop += bottom - bounds.bottom;
  }, [index]);

  function close() {
    window.scrollTo({ top: returnY.current, behavior: 'instant' });
    onDismiss();
  }

  function onKeyDown(event) {
    if (event.target.tagName === 'SELECT' || event.altKey || event.metaKey || event.ctrlKey) return;
    if (event.key === 'ArrowRight' || event.key === 'ArrowLeft') {
      event.preventDefault();
      step(event.key === 'ArrowRight' ? 1 : -1);
    }
  }

  return <dialog ref={dialog} className="awards-dialog" aria-labelledby="awards-heading"
    onClose={close} onKeyDown={onKeyDown}
    onClick={e => { if (e.target === dialog.current) dialog.current.close(); }}>
    <div className="awards-shell">
      <header className="awards-heading">
        <FolderOpen size={25} fill="#f7d55f" strokeWidth={1.6} aria-hidden="true" />
        <h3 id="awards-heading">精选获奖证书</h3>
        <span className="handwritten">awards</span>
        <button className="icon-button" aria-label="关闭证书" autoFocus onClick={() => dialog.current.close()}><X size={21}/></button>
      </header>
      <div className="awards-contents">
        <div className="award-index" role="group" aria-label="证书目录">
          {certificates.map((cert, i) => (
            <button key={cert.id} ref={index === i ? current : null} onClick={() => select(i)}
              aria-current={index === i ? 'true' : undefined}>
              <span>{serial(i)}</span>
              <span><strong>{cert.work}</strong><small>{cert.label} · {cert.prize}</small></span>
            </button>
          ))}
        </div>
        <select className="award-picker" aria-label="选择证书" value={index} onChange={e => select(Number(e.target.value))}>
          {certificates.map((cert, i) =>
            <option key={cert.id} value={i}>{serial(i)}　{cert.work.split(' · ')[0]} · {cert.prize}</option>
          )}
        </select>
        <div className="award-stage">
          <Original item={item} key={item.id} />
          <div className="award-caption" aria-live="polite" aria-atomic="true">
            <strong>{item.work}</strong>
            <span>{item.year} · {item.event} · {item.prize}</span>
          </div>
          <div className="award-controls">
            <button className="icon-button" aria-label="上一张证书" onClick={() => step(-1)}><ArrowLeft size={19}/></button>
            <span>{serial(index)} <span>/ {count}</span></span>
            <button className="icon-button" aria-label="下一张证书" onClick={() => step(1)}><ArrowRight size={19}/></button>
          </div>
        </div>
      </div>
    </div>
  </dialog>;
}

export default function Awards() {
  const [open, setOpen] = useState(false);
  return <div className="honors">
    <dl className="honors-stats">
      <div><dt>GPA</dt><dd>3.74<small>/4.00</small></dd></div>
      <div><dt>国家级奖项</dt><dd>5</dd></div>
      <div><dt>省级奖项</dt><dd>16</dd></div>
    </dl>
    <p className="scholarship"><Award size={17} strokeWidth={1.7} aria-hidden="true"/>苏州大学学习优秀一等奖学金</p>
    <button className="award-folder" aria-haspopup="dialog" onClick={() => setOpen(true)}>
      <span className="award-tab handwritten" aria-hidden="true">awards</span>
      <span className="award-front">
        <span className="award-link"><Star size={20} fill="currentColor" aria-hidden="true" />精选获奖证书<ArrowUpRight size={23} aria-hidden="true"/></span>
        {certificates.slice(0, 2).map(cert => <span className="award-highlight" key={cert.id}>
          <span>{cert.work.split(' · ')[0]}</span><span>{cert.label} {cert.prize}</span>
        </span>)}
      </span>
    </button>
    {open && <CertificateViewer onDismiss={() => setOpen(false)} />}
  </div>;
}
