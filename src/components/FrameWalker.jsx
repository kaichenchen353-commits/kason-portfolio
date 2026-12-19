import { useEffect, useRef, useState } from 'react';
import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import Draggable from './Draggable';

const facts = ['hey there!', 'Sketch. Build. Repeat.', 'A little curiosity.', 'Nice to meet you!'];
const travel = 11;
const rest = 1.6;

export default function FrameWalker() {
  const route = useRef();
  const timeline = useRef();
  const greetingTimer = useRef();
  const hoverTimer = useRef();
  const [hovered, setHovered] = useState(false);
  const [focused, setFocused] = useState(false);
  const [greeting, setGreeting] = useState(false);
  const [dragging, setDragging] = useState(false);
  const [visible, setVisible] = useState(true);
  const [fact, setFact] = useState(0);
  const paused = hovered || focused || greeting || dragging || !visible;
  const pausedRef = useRef(paused);
  pausedRef.current = paused;

  useGSAP(() => {
    const media = gsap.matchMedia();
    media.add('(min-width: 641px) and (prefers-reduced-motion: no-preference)', () => {
      const node = route.current;
      // The track is exactly as wide as the journey. Resizing needs no layout tween.
      const path = gsap.timeline({ repeat: -1, paused: true });
      for (const end of [100, 0]) {
        path.set(node, { attr: { 'data-walking': 'true' } })
          .to(node, { xPercent: end, duration: travel, ease: 'none', force3D: true })
          .set(node, { attr: { 'data-side': end ? 'right' : 'left' } }, '-=' + travel / 2)
          .set(node, { attr: { 'data-walking': 'false' } })
          .to({}, { duration: rest });
      }
      timeline.current = path;
      path.paused(pausedRef.current);
      return () => {
        timeline.current = null;
        node.dataset.walking = 'false';
        node.dataset.side = 'left';
      };
    });
    return () => media.revert();
  }, { scope: route });

  useEffect(() => { timeline.current?.paused(paused); }, [paused]);
  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => setVisible(entry.isIntersecting));
    observer.observe(route.current);
    return () => {
      observer.disconnect();
      clearTimeout(greetingTimer.current);
      clearTimeout(hoverTimer.current);
    };
  }, []);

  function pauseBriefly(event) {
    if (event.pointerType !== 'mouse') return;
    setHovered(true);
    clearTimeout(hoverTimer.current);
    // A stationary cursor shouldn't trap the walker indefinitely.
    hoverTimer.current = setTimeout(() => setHovered(false), 1300);
  }

  function greet() {
    setFact(i => (i + 1) % facts.length);
    setGreeting(true);
    clearTimeout(greetingTimer.current);
    greetingTimer.current = setTimeout(() => setGreeting(false), 900);
  }

  function drop(dx, dy, button) {
    const path = timeline.current;
    if (path) {
      const offset = gsap.getProperty(route.current, 'xPercent') / 100;
      const position = gsap.utils.clamp(0, 1, offset + dx / route.current.offsetWidth);
      const returning = path.time() >= travel + rest;
      path.time(returning ? travel + rest + (1 - position) * travel : position * travel);
    }
    // Keep the feet on the top edge after any horizontal or vertical drag.
    button.style.removeProperty('--drag-x');
    button.style.removeProperty('--drag-y');
  }

  const wave = greeting || hovered || focused;
  return <div className="frame-walker" ref={route} data-paused={paused}>
    <Draggable as="button" type="button" className={greeting ? 'avatar-character is-greeting' : 'avatar-character'}
      aria-label="KASON 小人：沿名字框走动，点击打招呼，也可以拖动" data-sticker
      onClick={greet} onDragStateChange={setDragging} onDrop={drop}
      onPointerEnter={pauseBriefly} onPointerLeave={() => setHovered(false)}
      onFocus={event => setFocused(event.currentTarget.matches(':focus-visible'))}
      onBlur={() => setFocused(false)}>
      <span className="walker-art" style={{ '--pose': wave ? '50%' : '0%' }} aria-hidden="true">
        <span className="avatar-sprite walker-body"/>
        <span className="avatar-sprite walker-leg walker-leg-left"/>
        <span className="avatar-sprite walker-leg walker-leg-right"/>
      </span>
      <span className={wave ? 'avatar-speech is-talking' : 'avatar-speech'} aria-live="polite">{facts[fact]}<i/></span>
      <span className="avatar-hint">say hi</span>
    </Draggable>
  </div>;
}
