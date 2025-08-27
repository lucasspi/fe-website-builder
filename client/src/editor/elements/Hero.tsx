import { useNode } from '@craftjs/core';

type HeroProps = { 
  // Content
  headline?: string;
  subtitle?: string;
  buttonText?: string;
  buttonHref?: string;
  
  // Typography
  headlineSize?: number;
  subtitleSize?: number;
  textColor?: string;
  
  // Layout & Spacing
  height?: 'small' | 'medium' | 'large' | 'full';
  textAlign?: 'left' | 'center' | 'right';
  contentPosition?: 'top' | 'center' | 'bottom';
  
  // Background
  backgroundColor?: string;
  backgroundImage?: string;
  overlayOpacity?: number;
  
  // Button Styling
  buttonStyle?: 'primary' | 'secondary' | 'outline';
  buttonColor?: string;
};

export const Hero = ({ 
  headline = 'Welcome to Our Website',
  subtitle = 'Create amazing experiences with our platform',
  buttonText = 'Get Started',
  buttonHref = '#',
  headlineSize = 48,
  subtitleSize = 18,
  textColor = '#ffffff',
  height = 'large',
  textAlign = 'center',
  contentPosition = 'center',
  backgroundColor = '#1f2937',
  backgroundImage = '',
  overlayOpacity = 0.5,
  buttonStyle = 'primary',
  buttonColor = '#3b82f6'
}: HeroProps) => {
  const { connectors: { connect, drag }, selected, hovered } = useNode((state) => ({
    selected: state.events.selected,
    hovered: state.events.hovered,
  }));

  const heightClasses = {
    small: 'min-h-[40vh]',
    medium: 'min-h-[60vh]', 
    large: 'min-h-[80vh]',
    full: 'min-h-screen'
  };

  const textAlignClasses = {
    left: 'text-left',
    center: 'text-center',
    right: 'text-right'
  };

  const contentPositionClasses = {
    top: 'justify-start pt-16',
    center: 'justify-center',
    bottom: 'justify-end pb-16'
  };

  const buttonStyleClasses = {
    primary: 'inline-flex items-center font-medium transition-all duration-200 hover:opacity-90',
    secondary: 'inline-flex items-center font-medium transition-all duration-200 hover:opacity-90 border-2',
    outline: 'inline-flex items-center font-medium transition-all duration-200 hover:bg-opacity-10 border-2 bg-transparent'
  };

  const getButtonStyles = () => {
    const baseStyles = {
      color: buttonStyle === 'outline' ? buttonColor : (buttonStyle === 'secondary' ? buttonColor : '#ffffff'),
      borderRadius: '8px',
      padding: '12px 24px',
      fontSize: '16px',
      textDecoration: 'none'
    };

    switch (buttonStyle) {
      case 'primary':
        return {
          ...baseStyles,
          backgroundColor: buttonColor,
          border: 'none'
        };
      case 'secondary':
        return {
          ...baseStyles,
          backgroundColor: '#ffffff',
          borderColor: buttonColor,
          color: buttonColor
        };
      case 'outline':
        return {
          ...baseStyles,
          backgroundColor: 'transparent',
          borderColor: buttonColor,
          color: buttonColor
        };
      default:
        return baseStyles;
    }
  };

  return (
    <section 
      ref={ref => connect(drag(ref!))} 
      className={`relative w-full ${heightClasses[height]} flex items-center ${contentPositionClasses[contentPosition]} ${selected ? 'craft-selected' : hovered ? 'craft-hovered' : ''}`}
      style={{ 
        backgroundColor: backgroundImage ? 'transparent' : backgroundColor,
        backgroundImage: backgroundImage ? `url(${backgroundImage})` : undefined,
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        backgroundRepeat: 'no-repeat'
      }}
      data-testid="hero-element"
    >
      {/* Background overlay for images */}
      {backgroundImage && (
        <div 
          className="absolute inset-0 bg-black"
          style={{ opacity: overlayOpacity }}
          data-testid="hero-overlay"
        />
      )}
      
      {/* Content */}
      <div className="relative z-10 w-full px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto">
          <div className={`space-y-6 ${textAlignClasses[textAlign]}`}>
            {/* Headline */}
            <h1 
              className="font-bold leading-tight"
              style={{ 
                fontSize: `${headlineSize}px`,
                color: textColor
              }}
              data-testid="hero-headline"
            >
              {headline}
            </h1>
            
            {/* Subtitle */}
            <p 
              className="leading-relaxed opacity-90 max-w-2xl mx-auto"
              style={{ 
                fontSize: `${subtitleSize}px`,
                color: textColor
              }}
              data-testid="hero-subtitle"
            >
              {subtitle}
            </p>
            
            {/* Call-to-action button */}
            {buttonText && (
              <div className={`pt-4 ${textAlign === 'center' ? 'flex justify-center' : textAlign === 'right' ? 'flex justify-end' : 'flex justify-start'}`}>
                <a
                  href={buttonHref}
                  className={buttonStyleClasses[buttonStyle]}
                  style={getButtonStyles()}
                  data-testid="hero-button"
                >
                  {buttonText}
                </a>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};

const HeroSettings = () => {
  const { actions: { setProp }, props } = useNode((node) => ({
    props: node.data.props
  }));

  return (
    <div className="space-y-4">
      <div>
        <h3 className="text-xs font-semibold text-slate-700 uppercase tracking-wide mb-3">Content</h3>
        <div className="space-y-3">
          <div>
            <label className="block text-xs font-medium text-slate-600 mb-1">Headline</label>
            <textarea 
              value={props.headline || 'Welcome to Our Website'}
              onChange={(e) => setProp((prop: HeroProps) => prop.headline = e.target.value)}
              className="w-full px-3 py-2 text-sm border border-slate-200 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              rows={2}
              data-testid="textarea-hero-headline"
            />
          </div>
          <div>
            <label className="block text-xs font-medium text-slate-600 mb-1">Subtitle</label>
            <textarea 
              value={props.subtitle || 'Create amazing experiences with our platform'}
              onChange={(e) => setProp((prop: HeroProps) => prop.subtitle = e.target.value)}
              className="w-full px-3 py-2 text-sm border border-slate-200 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              rows={3}
              data-testid="textarea-hero-subtitle"
            />
          </div>
          <div>
            <label className="block text-xs font-medium text-slate-600 mb-1">Button Text</label>
            <input 
              type="text" 
              value={props.buttonText || 'Get Started'}
              onChange={(e) => setProp((prop: HeroProps) => prop.buttonText = e.target.value)}
              className="w-full px-3 py-2 text-sm border border-slate-200 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              data-testid="input-hero-button-text"
            />
          </div>
          <div>
            <label className="block text-xs font-medium text-slate-600 mb-1">Button Link (href)</label>
            <input 
              type="text" 
              value={props.buttonHref || '#'}
              onChange={(e) => setProp((prop: HeroProps) => prop.buttonHref = e.target.value)}
              className="w-full px-3 py-2 text-sm border border-slate-200 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              placeholder="https://example.com"
              data-testid="input-hero-button-href"
            />
          </div>
        </div>
      </div>

      <div>
        <h3 className="text-xs font-semibold text-slate-700 uppercase tracking-wide mb-3">Typography</h3>
        <div className="space-y-3">
          <div>
            <label className="block text-xs font-medium text-slate-600 mb-1">Headline Size</label>
            <input 
              type="number" 
              value={props.headlineSize || 48}
              onChange={(e) => setProp((prop: HeroProps) => prop.headlineSize = Number(e.target.value))}
              className="w-full px-3 py-2 text-sm border border-slate-200 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              min="16"
              max="120"
              data-testid="input-hero-headline-size"
            />
          </div>
          <div>
            <label className="block text-xs font-medium text-slate-600 mb-1">Subtitle Size</label>
            <input 
              type="number" 
              value={props.subtitleSize || 18}
              onChange={(e) => setProp((prop: HeroProps) => prop.subtitleSize = Number(e.target.value))}
              className="w-full px-3 py-2 text-sm border border-slate-200 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              min="12"
              max="48"
              data-testid="input-hero-subtitle-size"
            />
          </div>
          <div>
            <label className="block text-xs font-medium text-slate-600 mb-1">Text Color</label>
            <div className="flex gap-2">
              <input 
                type="color" 
                value={props.textColor || '#ffffff'}
                onChange={(e) => setProp((prop: HeroProps) => prop.textColor = e.target.value)}
                className="w-12 h-9 border border-slate-200 rounded-md cursor-pointer"
                data-testid="input-hero-text-color"
              />
              <input 
                type="text" 
                value={props.textColor || '#ffffff'}
                onChange={(e) => setProp((prop: HeroProps) => prop.textColor = e.target.value)}
                className="flex-1 px-3 py-2 text-sm border border-slate-200 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                data-testid="input-hero-text-color-hex"
              />
            </div>
          </div>
        </div>
      </div>

      <div>
        <h3 className="text-xs font-semibold text-slate-700 uppercase tracking-wide mb-3">Layout</h3>
        <div className="space-y-3">
          <div>
            <label className="block text-xs font-medium text-slate-600 mb-1">Height</label>
            <select 
              value={props.height || 'large'}
              onChange={(e) => setProp((prop: HeroProps) => prop.height = e.target.value as any)}
              className="w-full px-3 py-2 text-sm border border-slate-200 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              data-testid="select-hero-height"
            >
              <option value="small">Small (40vh)</option>
              <option value="medium">Medium (60vh)</option>
              <option value="large">Large (80vh)</option>
              <option value="full">Full Screen (100vh)</option>
            </select>
          </div>
          <div>
            <label className="block text-xs font-medium text-slate-600 mb-1">Text Alignment</label>
            <select 
              value={props.textAlign || 'center'}
              onChange={(e) => setProp((prop: HeroProps) => prop.textAlign = e.target.value as any)}
              className="w-full px-3 py-2 text-sm border border-slate-200 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              data-testid="select-hero-text-align"
            >
              <option value="left">Left</option>
              <option value="center">Center</option>
              <option value="right">Right</option>
            </select>
          </div>
          <div>
            <label className="block text-xs font-medium text-slate-600 mb-1">Content Position</label>
            <select 
              value={props.contentPosition || 'center'}
              onChange={(e) => setProp((prop: HeroProps) => prop.contentPosition = e.target.value as any)}
              className="w-full px-3 py-2 text-sm border border-slate-200 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              data-testid="select-hero-content-position"
            >
              <option value="top">Top</option>
              <option value="center">Center</option>
              <option value="bottom">Bottom</option>
            </select>
          </div>
        </div>
      </div>

      <div>
        <h3 className="text-xs font-semibold text-slate-700 uppercase tracking-wide mb-3">Background</h3>
        <div className="space-y-3">
          <div>
            <label className="block text-xs font-medium text-slate-600 mb-1">Background Color</label>
            <div className="flex gap-2">
              <input 
                type="color" 
                value={props.backgroundColor || '#1f2937'}
                onChange={(e) => setProp((prop: HeroProps) => prop.backgroundColor = e.target.value)}
                className="w-12 h-9 border border-slate-200 rounded-md cursor-pointer"
                data-testid="input-hero-background-color"
              />
              <input 
                type="text" 
                value={props.backgroundColor || '#1f2937'}
                onChange={(e) => setProp((prop: HeroProps) => prop.backgroundColor = e.target.value)}
                className="flex-1 px-3 py-2 text-sm border border-slate-200 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                data-testid="input-hero-background-color-hex"
              />
            </div>
          </div>
          <div>
            <label className="block text-xs font-medium text-slate-600 mb-1">Background Image URL</label>
            <input 
              type="text" 
              value={props.backgroundImage || ''}
              onChange={(e) => setProp((prop: HeroProps) => prop.backgroundImage = e.target.value)}
              className="w-full px-3 py-2 text-sm border border-slate-200 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              placeholder="https://example.com/image.jpg"
              data-testid="input-hero-background-image"
            />
          </div>
          <div>
            <label className="block text-xs font-medium text-slate-600 mb-1">Overlay Opacity</label>
            <div className="flex items-center gap-2">
              <input 
                type="range" 
                min="0" 
                max="1" 
                step="0.1"
                value={props.overlayOpacity || 0.5}
                onChange={(e) => setProp((prop: HeroProps) => prop.overlayOpacity = Number(e.target.value))}
                className="flex-1"
                data-testid="input-hero-overlay-opacity"
              />
              <span className="text-xs text-slate-500 w-12">{((props.overlayOpacity || 0.5) * 100).toFixed(0)}%</span>
            </div>
          </div>
        </div>
      </div>

      <div>
        <h3 className="text-xs font-semibold text-slate-700 uppercase tracking-wide mb-3">Button</h3>
        <div className="space-y-3">
          <div>
            <label className="block text-xs font-medium text-slate-600 mb-1">Button Style</label>
            <select 
              value={props.buttonStyle || 'primary'}
              onChange={(e) => setProp((prop: HeroProps) => prop.buttonStyle = e.target.value as any)}
              className="w-full px-3 py-2 text-sm border border-slate-200 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              data-testid="select-hero-button-style"
            >
              <option value="primary">Primary</option>
              <option value="secondary">Secondary</option>
              <option value="outline">Outline</option>
            </select>
          </div>
          <div>
            <label className="block text-xs font-medium text-slate-600 mb-1">Button Color</label>
            <div className="flex gap-2">
              <input 
                type="color" 
                value={props.buttonColor || '#3b82f6'}
                onChange={(e) => setProp((prop: HeroProps) => prop.buttonColor = e.target.value)}
                className="w-12 h-9 border border-slate-200 rounded-md cursor-pointer"
                data-testid="input-hero-button-color"
              />
              <input 
                type="text" 
                value={props.buttonColor || '#3b82f6'}
                onChange={(e) => setProp((prop: HeroProps) => prop.buttonColor = e.target.value)}
                className="flex-1 px-3 py-2 text-sm border border-slate-200 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                data-testid="input-hero-button-color-hex"
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

(Hero as any).craft = {
  displayName: 'Hero',
  props: { 
    headline: 'Welcome to Our Website',
    subtitle: 'Create amazing experiences with our platform',
    buttonText: 'Get Started',
    buttonHref: '#',
    headlineSize: 48,
    subtitleSize: 18,
    textColor: '#ffffff',
    height: 'large',
    textAlign: 'center',
    contentPosition: 'center',
    backgroundColor: '#1f2937',
    backgroundImage: '',
    overlayOpacity: 0.5,
    buttonStyle: 'primary',
    buttonColor: '#3b82f6'
  },
  related: {
    settings: HeroSettings
  }
};
