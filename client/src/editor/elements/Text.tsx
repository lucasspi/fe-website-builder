import { useNode } from '@craftjs/core';

type TextProps = { 
  text?: string; 
  fontSize?: number;
  fontWeight?: 'normal' | 'medium' | 'semibold' | 'bold';
  color?: string;
  align?: 'left' | 'center' | 'right';
};

export const Text = ({ 
  text = 'Edit me', 
  fontSize = 16,
  fontWeight = 'normal',
  color = '#000000',
  align = 'left'
}: TextProps) => {
  const { connectors: { connect, drag }, selected, hovered } = useNode((state) => ({
    selected: state.events.selected,
    hovered: state.events.hovered,
  }));

  const fontWeightClasses = {
    normal: 'font-normal',
    medium: 'font-medium', 
    semibold: 'font-semibold',
    bold: 'font-bold'
  };

  return (
    <p 
      ref={ref => connect(drag(ref!))} 
      className={`${selected ? 'craft-selected' : hovered ? 'craft-hovered' : ''} ${fontWeightClasses[fontWeight]}`}
      style={{ 
        fontSize: `${fontSize}px`,
        color,
        textAlign: align
      }}
      data-testid="text-element"
    >
      {text}
    </p>
  );
};

const TextSettings = () => {
  const { actions: { setProp }, props } = useNode((node) => ({
    props: node.data.props
  }));

  return (
    <div className="space-y-4">
      <div>
        <h3 className="text-xs font-semibold text-slate-700 uppercase tracking-wide mb-3">Content</h3>
        <div className="space-y-3">
          <div>
            <label className="block text-xs font-medium text-slate-600 mb-1">Text</label>
            <textarea 
              value={props.text || 'Edit me'}
              onChange={(e) => setProp((prop: TextProps) => prop.text = e.target.value)}
              className="w-full px-3 py-2 text-sm border border-slate-200 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              rows={3}
              data-testid="textarea-text-content"
            />
          </div>
        </div>
      </div>

      <div>
        <h3 className="text-xs font-semibold text-slate-700 uppercase tracking-wide mb-3">Typography</h3>
        <div className="space-y-3">
          <div>
            <label className="block text-xs font-medium text-slate-600 mb-1">Font Size</label>
            <input 
              type="number" 
              value={props.fontSize || 16}
              onChange={(e) => setProp((prop: TextProps) => prop.fontSize = Number(e.target.value))}
              className="w-full px-3 py-2 text-sm border border-slate-200 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              data-testid="input-text-font-size"
            />
          </div>
          <div>
            <label className="block text-xs font-medium text-slate-600 mb-1">Font Weight</label>
            <select 
              value={props.fontWeight || 'normal'}
              onChange={(e) => setProp((prop: TextProps) => prop.fontWeight = e.target.value as any)}
              className="w-full px-3 py-2 text-sm border border-slate-200 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              data-testid="select-text-font-weight"
            >
              <option value="normal">Normal</option>
              <option value="medium">Medium</option>
              <option value="semibold">Semibold</option>
              <option value="bold">Bold</option>
            </select>
          </div>
          <div>
            <label className="block text-xs font-medium text-slate-600 mb-1">Color</label>
            <div className="flex gap-2">
              <input 
                type="color" 
                value={props.color || '#000000'}
                onChange={(e) => setProp((prop: TextProps) => prop.color = e.target.value)}
                className="w-12 h-9 border border-slate-200 rounded-md cursor-pointer"
                data-testid="input-text-color"
              />
              <input 
                type="text" 
                value={props.color || '#000000'}
                onChange={(e) => setProp((prop: TextProps) => prop.color = e.target.value)}
                className="flex-1 px-3 py-2 text-sm border border-slate-200 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                data-testid="input-text-color-hex"
              />
            </div>
          </div>
          <div>
            <label className="block text-xs font-medium text-slate-600 mb-1">Alignment</label>
            <select 
              value={props.align || 'left'}
              onChange={(e) => setProp((prop: TextProps) => prop.align = e.target.value as any)}
              className="w-full px-3 py-2 text-sm border border-slate-200 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              data-testid="select-text-alignment"
            >
              <option value="left">Left</option>
              <option value="center">Center</option>
              <option value="right">Right</option>
            </select>
          </div>
        </div>
      </div>
    </div>
  );
};

(Text as any).craft = {
  displayName: 'Text',
  props: { 
    text: 'Edit me', 
    fontSize: 16,
    fontWeight: 'normal',
    color: '#000000',
    align: 'left'
  },
  related: {
    settings: TextSettings
  }
};
