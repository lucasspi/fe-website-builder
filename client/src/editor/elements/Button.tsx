import { useNode } from '@craftjs/core';

type ButtonProps = { 
  label?: string; 
  href?: string;
  backgroundColor?: string;
  textColor?: string;
  borderRadius?: number;
  padding?: number;
  fontSize?: number;
};

export const Button = ({ 
  label = 'Click me', 
  href = '#',
  backgroundColor = '#3B82F6',
  textColor = '#ffffff',
  borderRadius = 8,
  padding = 12,
  fontSize = 14
}: ButtonProps) => {
  const { connectors: { connect, drag }, selected, hovered } = useNode((state) => ({
    selected: state.events.selected,
    hovered: state.events.hovered,
  }));

  return (
    <div 
      ref={ref => connect(drag(ref!))}
      className={`inline-block ${selected ? 'craft-selected' : hovered ? 'craft-hovered' : ''}`}
      data-testid="button-container"
    >
      <a
        href={href}
        className="inline-flex items-center font-medium transition-all duration-200 hover:opacity-90"
        style={{
          backgroundColor,
          color: textColor,
          borderRadius: `${borderRadius}px`,
          padding: `${padding}px ${padding * 1.5}px`,
          fontSize: `${fontSize}px`,
          textDecoration: 'none'
        }}
        data-testid="button-element"
      >
        {label}
      </a>
    </div>
  );
};

const ButtonSettings = () => {
  const { actions: { setProp }, props } = useNode((node) => ({
    props: node.data.props
  }));

  return (
    <div className="space-y-4">
      <div>
        <h3 className="text-xs font-semibold text-slate-700 uppercase tracking-wide mb-3">Content</h3>
        <div className="space-y-3">
          <div>
            <label className="block text-xs font-medium text-slate-600 mb-1">Label</label>
            <input 
              type="text" 
              value={props.label || 'Click me'}
              onChange={(e) => setProp((prop: ButtonProps) => prop.label = e.target.value)}
              className="w-full px-3 py-2 text-sm border border-slate-200 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              data-testid="input-button-label"
            />
          </div>
          <div>
            <label className="block text-xs font-medium text-slate-600 mb-1">Link (href)</label>
            <input 
              type="text" 
              value={props.href || '#'}
              onChange={(e) => setProp((prop: ButtonProps) => prop.href = e.target.value)}
              className="w-full px-3 py-2 text-sm border border-slate-200 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              placeholder="https://example.com"
              data-testid="input-button-href"
            />
          </div>
        </div>
      </div>

      <div>
        <h3 className="text-xs font-semibold text-slate-700 uppercase tracking-wide mb-3">Appearance</h3>
        <div className="space-y-3">
          <div>
            <label className="block text-xs font-medium text-slate-600 mb-1">Background Color</label>
            <div className="flex gap-2">
              <input 
                type="color" 
                value={props.backgroundColor || '#3B82F6'}
                onChange={(e) => setProp((prop: ButtonProps) => prop.backgroundColor = e.target.value)}
                className="w-12 h-9 border border-slate-200 rounded-md cursor-pointer"
                data-testid="input-button-background-color"
              />
              <input 
                type="text" 
                value={props.backgroundColor || '#3B82F6'}
                onChange={(e) => setProp((prop: ButtonProps) => prop.backgroundColor = e.target.value)}
                className="flex-1 px-3 py-2 text-sm border border-slate-200 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                data-testid="input-button-background-hex"
              />
            </div>
          </div>
          <div>
            <label className="block text-xs font-medium text-slate-600 mb-1">Text Color</label>
            <div className="flex gap-2">
              <input 
                type="color" 
                value={props.textColor || '#ffffff'}
                onChange={(e) => setProp((prop: ButtonProps) => prop.textColor = e.target.value)}
                className="w-12 h-9 border border-slate-200 rounded-md cursor-pointer"
                data-testid="input-button-text-color"
              />
              <input 
                type="text" 
                value={props.textColor || '#ffffff'}
                onChange={(e) => setProp((prop: ButtonProps) => prop.textColor = e.target.value)}
                className="flex-1 px-3 py-2 text-sm border border-slate-200 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                data-testid="input-button-text-hex"
              />
            </div>
          </div>
          <div>
            <label className="block text-xs font-medium text-slate-600 mb-1">Font Size</label>
            <input 
              type="number" 
              value={props.fontSize || 14}
              onChange={(e) => setProp((prop: ButtonProps) => prop.fontSize = Number(e.target.value))}
              className="w-full px-3 py-2 text-sm border border-slate-200 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              data-testid="input-button-font-size"
            />
          </div>
          <div>
            <label className="block text-xs font-medium text-slate-600 mb-1">Border Radius</label>
            <div className="flex items-center gap-2">
              <input 
                type="range" 
                min="0" 
                max="32" 
                value={props.borderRadius || 8}
                onChange={(e) => setProp((prop: ButtonProps) => prop.borderRadius = Number(e.target.value))}
                className="flex-1"
                data-testid="input-button-border-radius"
              />
              <span className="text-xs text-slate-500 w-8">{props.borderRadius || 8}px</span>
            </div>
          </div>
          <div>
            <label className="block text-xs font-medium text-slate-600 mb-1">Padding</label>
            <input 
              type="number" 
              value={props.padding || 12}
              onChange={(e) => setProp((prop: ButtonProps) => prop.padding = Number(e.target.value))}
              className="w-full px-3 py-2 text-sm border border-slate-200 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              data-testid="input-button-padding"
            />
          </div>
        </div>
      </div>
    </div>
  );
};

(Button as any).craft = { 
  displayName: 'Button', 
  props: { 
    label: 'Click me', 
    href: '#',
    backgroundColor: '#3B82F6',
    textColor: '#ffffff',
    borderRadius: 8,
    padding: 12,
    fontSize: 14
  },
  related: {
    settings: ButtonSettings
  }
};
