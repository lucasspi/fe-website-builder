import { useNode } from '@craftjs/core';
import { Button } from '../../components/ui/button';

type HeroAction = {
  text: string;
  href?: string;
  onClick?: () => void;
};

type PoorHeroProps = {
  title?: string;
  subtitle?: string;
  primaryAction?: HeroAction;
  secondaryAction?: HeroAction;
  imageUrl?: string;
  paddingY?: number;
  backgroundColor?: string;
  textAlign?: 'left' | 'center' | 'right';
};

export const PoorHero = ({
  title = "Build Something Amazing",
  subtitle = "Create stunning websites with our powerful, intuitive website builder. No coding required.",
  primaryAction = { text: "Get Started", href: "#" },
  secondaryAction = { text: "Learn More", href: "#" },
  imageUrl = "https://media.istockphoto.com/id/1014092414/photo/silhouette-of-businessman.jpg?s=612x612&w=0&k=20&c=SYRCSYBaSDGixjRrZviqrd3MEmxXLQIOvDVOpIE3bOw=",
  paddingY = 24,
  backgroundColor = "#ffffff",
  textAlign = "center"
}: PoorHeroProps) => {
  const { connectors: { connect, drag }, selected, hovered } = useNode((state) => ({
    selected: state.events.selected,
    hovered: state.events.hovered,
  }));

  const handleActionClick = (action?: HeroAction) => {
    if (!action) return;
    
    if (action.onClick) {
      action.onClick();
    } else if (action.href) {
      window.open(action.href, '_blank', 'noopener,noreferrer');
    }
  };

  const textAlignClass = {
    left: 'text-left',
    center: 'text-center',
    right: 'text-right'
  }[textAlign];

  const justifyClass = {
    left: 'justify-start',
    center: 'justify-center',
    right: 'justify-end'
  }[textAlign];

  return (
    <section
      ref={ref => connect(drag(ref!))}
      className={`relative w-full ${selected ? 'craft-selected' : hovered ? 'craft-hovered' : ''}`}
      style={{ 
        backgroundColor,
        paddingTop: `${paddingY}px`,
        paddingBottom: `${paddingY}px`
      }}
      role="banner"
      aria-label="Hero section"
    >
      <div className="container mx-auto">
        {/* Mobile-first responsive grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 items-center min-h-[500px]">
          
          {/* Content Section */}
          <div className={`space-y-6 lg:space-y-8 ${textAlignClass} order-2 lg:order-1`}>
            
            {/* Title */}
            <h1 className="text-3xl sm:text-4xl lg:text-5xl xl:text-6xl font-bold leading-tight text-gray-900">
              {title}
            </h1>
            
            {/* Subtitle */}
            <p>
              {subtitle}
            </p>
            
            {/* CTA Buttons */}
            <div className={`flex flex-col  ${justifyClass}`}>
              {primaryAction && (
                <button
                  onClick={() => handleActionClick(primaryAction)}
                  className="inline-flex items-center justify-center px-6 py-3 text-base font-medium text-white bg-blue-600 hover:bg-blue-700 rounded-lg shadow-lg transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2"
                  aria-label={`${primaryAction.text} - Primary action`}
                >
                  {primaryAction.text}
                </button>
              )}
              
              {secondaryAction && (
                <button
                  onClick={() => handleActionClick(secondaryAction)}
                  className="inline-flex items-center justify-center px-6 py-3 text-base font-medium text-blue-600 bg-white border-2 border-blue-600 hover:bg-blue-50 rounded-lg shadow-lg transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2"
                  aria-label={`${secondaryAction.text} - Secondary action`}
                >
                  {secondaryAction.text}
                </button>
              )}
            </div>
          </div>
          
          {/* Image Section */}
          <div className="order-1 lg:order-2">
            <div className="relative w-full h-64 sm:h-80 lg:h-96 xl:h-[500px] rounded-2xl overflow-hidden ">
              <img
                src={imageUrl}
                alt="Hero illustration"
                className="w-full h-full object-cover transition-transform duration-300 hover:scale-105"
                loading="lazy"
                onError={(e) => {
                  const target = e.target as HTMLImageElement;
                  target.src = "https://via.placeholder.com/600x400/f3f4f6/9ca3af?text=Image+Not+Found";
                }}
              />
              
              {/* Image overlay for better text contrast if needed */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/10 to-transparent opacity-0 hover:opacity-100 transition-opacity duration-300" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

// Craft.js settings
PoorHero.craft = {
  displayName: "PoorHero",
  props: {
    title: "Build Something Amazing",
    subtitle: "Create stunning websites with our powerful, intuitive website builder. No coding required.",
    primaryAction: { text: "Get Started", href: "#" },
    secondaryAction: { text: "Learn More", href: "#" },
    imageUrl: "https://media.istockphoto.com/id/1014092414/photo/silhouette-of-businessman.jpg?s=612x612&w=0&k=20&c=SYRCSYBaSDGixjRrZviqrd3MEmxXLQIOvDVOpIE3bOw=",
    paddingY: 24,
    backgroundColor: "#ffffff",
    textAlign: "center"
  },
  related: {
    settings: () => {
      // This would be used for the settings panel in the editor
      return (
        <div className="space-y-4 p-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Title
            </label>
            <input 
              type="text" 
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
              placeholder="Enter hero title"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Subtitle
            </label>
            <textarea 
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
              rows={3}
              placeholder="Enter hero subtitle"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Image URL
            </label>
            <input 
              type="url" 
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
              placeholder="Enter image URL"
            />
          </div>
        </div>
      );
    }
  }
};
