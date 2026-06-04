import { cn } from '../../utils/helpers';

/**
 * A reusable Glassmorphism card component
 * 
 * @param {object} props
 * @param {React.ReactNode} props.children
 * @param {string} props.className
 * @param {boolean} props.interactive If true, adds hover effects
 * @returns {JSX.Element}
 */
export function GlassCard({ children, className, interactive = false, ...props }) {
  return (
    <div 
      className={cn(
        interactive ? 'glass-card' : 'glass-panel rounded-xl',
        'p-6 relative',
        className
      )}
      {...props}
    >
      {/* Decorative ambient light effect for glassmorphism */}
      <div className="absolute inset-0 bg-gradient-to-br from-white/5 to-transparent opacity-50 rounded-xl pointer-events-none" />
      
      <div className="relative z-10">
        {children}
      </div>
    </div>
  );
}
