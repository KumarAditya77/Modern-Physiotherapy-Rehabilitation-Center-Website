import { useRevealOnScroll } from '../hooks/useRevealOnScroll';

export default function Reveal({ children, className = '' }) {
  const [ref, isVisible] = useRevealOnScroll();

  return (
    <div ref={ref} className={`reveal ${isVisible ? 'is-visible' : ''} ${className}`}>
      {children}
    </div>
  );
}
