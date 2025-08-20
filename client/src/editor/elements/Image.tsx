import { useNode } from '@craftjs/core';

type ImageProps = { 
  src?: string; 
  alt?: string; 
  width?: number;
  height?: number;
  borderRadius?: number;
  objectFit?: 'cover' | 'contain' | 'fill' | 'scale-down' | 'none';
};

export const Image = ({ 
  src = 'https://images.unsplash.com/photo-1497366216548-37526070297c?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=400', 
  alt = 'image', 
  width = 400,
  height = 200,
  borderRadius = 8,
  objectFit = 'cover'
}: ImageProps) => {
  const { connectors: { connect, drag }, selected, hovered } = useNode((state) => ({
    selected: state.events.selected,
    hovered: state.events.hovered,
  }));

  return (
    <div 
      ref={ref => connect(drag(ref!))}
      className={`inline-block ${selected ? 'craft-selected' : hovered ? 'craft-hovered' : ''}`}
      data-testid="image-container"
    >
      <img 
        src={src} 
        alt={alt} 
        style={{
          width: `${width}px`,
          height: `${height}px`,
          borderRadius: `${borderRadius}px`,
          objectFit
        }}
        className="block"
        data-testid="image-element"
      />
    </div>
  );
};

const ImageSettings = () => {
  const { actions: { setProp }, props } = useNode((node) => ({
    props: node.data.props
  }));

  return (
    <div className="space-y-4">
      <div>
        <h3 className="text-xs font-semibold text-slate-700 uppercase tracking-wide mb-3">Source</h3>
        <div className="space-y-3">
          <div>
            <label className="block text-xs font-medium text-slate-600 mb-1">Image URL</label>
            <input 
              type="text" 
              value={props.src || ''}
              onChange={(e) => setProp((prop: ImageProps) => prop.src = e.target.value)}
              className="w-full px-3 py-2 text-sm border border-slate-200 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              placeholder="https://example.com/image.jpg"
              data-testid="input-image-src"
            />
          </div>
          <div>
            <label className="block text-xs font-medium text-slate-600 mb-1">Alt Text</label>
            <input 
              type="text" 
              value={props.alt || 'image'}
              onChange={(e) => setProp((prop: ImageProps) => prop.alt = e.target.value)}
              className="w-full px-3 py-2 text-sm border border-slate-200 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              data-testid="input-image-alt"
            />
          </div>
        </div>
      </div>

      <div>
        <h3 className="text-xs font-semibold text-slate-700 uppercase tracking-wide mb-3">Dimensions</h3>
        <div className="space-y-3">
          <div>
            <label className="block text-xs font-medium text-slate-600 mb-1">Width</label>
            <input 
              type="number" 
              value={props.width || 400}
              onChange={(e) => setProp((prop: ImageProps) => prop.width = Number(e.target.value))}
              className="w-full px-3 py-2 text-sm border border-slate-200 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              data-testid="input-image-width"
            />
          </div>
          <div>
            <label className="block text-xs font-medium text-slate-600 mb-1">Height</label>
            <input 
              type="number" 
              value={props.height || 200}
              onChange={(e) => setProp((prop: ImageProps) => prop.height = Number(e.target.value))}
              className="w-full px-3 py-2 text-sm border border-slate-200 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              data-testid="input-image-height"
            />
          </div>
          <div>
            <label className="block text-xs font-medium text-slate-600 mb-1">Object Fit</label>
            <select 
              value={props.objectFit || 'cover'}
              onChange={(e) => setProp((prop: ImageProps) => prop.objectFit = e.target.value as any)}
              className="w-full px-3 py-2 text-sm border border-slate-200 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              data-testid="select-image-object-fit"
            >
              <option value="cover">Cover</option>
              <option value="contain">Contain</option>
              <option value="fill">Fill</option>
              <option value="scale-down">Scale Down</option>
              <option value="none">None</option>
            </select>
          </div>
        </div>
      </div>

      <div>
        <h3 className="text-xs font-semibold text-slate-700 uppercase tracking-wide mb-3">Appearance</h3>
        <div className="space-y-3">
          <div>
            <label className="block text-xs font-medium text-slate-600 mb-1">Border Radius</label>
            <div className="flex items-center gap-2">
              <input 
                type="range" 
                min="0" 
                max="32" 
                value={props.borderRadius || 8}
                onChange={(e) => setProp((prop: ImageProps) => prop.borderRadius = Number(e.target.value))}
                className="flex-1"
                data-testid="input-image-border-radius"
              />
              <span className="text-xs text-slate-500 w-8">{props.borderRadius || 8}px</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

(Image as any).craft = { 
  displayName: 'Image', 
  props: { 
    src: 'https://images.unsplash.com/photo-1497366216548-37526070297c?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=400', 
    alt: 'image', 
    width: 400,
    height: 200,
    borderRadius: 8,
    objectFit: 'cover'
  },
  related: {
    settings: ImageSettings
  }
};
