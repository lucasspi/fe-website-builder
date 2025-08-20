import { useNode } from '@craftjs/core';
import { useState } from 'react';

type ContainerProps = { 
  padding?: number; 
  background?: string; 
  align?: 'left' | 'center' | 'right';
  borderRadius?: number;
  marginTop?: number;
  marginBottom?: number;
};

export const Container = ({ 
  padding = 24, 
  background = '#ffffff', 
  align = 'left',
  borderRadius = 8,
  marginTop = 0,
  marginBottom = 16,
  children 
}: React.PropsWithChildren<ContainerProps>) => {
  const { connectors: { connect, drag }, selected, hovered } = useNode((state) => ({
    selected: state.events.selected,
    hovered: state.events.hovered,
  }));

  return (
    <div
      ref={ref => connect(drag(ref!))}
      className={`relative ${selected ? 'craft-selected' : hovered ? 'craft-hovered' : ''}`}
      style={{ 
        padding: `${padding}px`, 
        background, 
        textAlign: align,
        borderRadius: `${borderRadius}px`,
        marginTop: `${marginTop}px`,
        marginBottom: `${marginBottom}px`,
        minHeight: 40 
      }}
      data-testid="container-element"
    >
      {children}
    </div>
  );
};

const ContainerSettings = () => {
  const { actions: { setProp }, props } = useNode((node) => ({
    props: node.data.props
  }));

  return (
    <div className="space-y-4">
      <div>
        <h3 className="text-xs font-semibold text-slate-700 uppercase tracking-wide mb-3">Layout</h3>
        <div className="space-y-3">
          <div>
            <label className="block text-xs font-medium text-slate-600 mb-1">Padding</label>
            <input 
              type="number" 
              value={props.padding || 24}
              onChange={(e) => setProp((prop: ContainerProps) => prop.padding = Number(e.target.value))}
              className="w-full px-3 py-2 text-sm border border-slate-200 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              data-testid="input-container-padding"
            />
          </div>
          <div>
            <label className="block text-xs font-medium text-slate-600 mb-1">Alignment</label>
            <select 
              value={props.align || 'left'}
              onChange={(e) => setProp((prop: ContainerProps) => prop.align = e.target.value as any)}
              className="w-full px-3 py-2 text-sm border border-slate-200 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              data-testid="select-container-alignment"
            >
              <option value="left">Left</option>
              <option value="center">Center</option>
              <option value="right">Right</option>
            </select>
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
                value={props.background || '#ffffff'}
                onChange={(e) => setProp((prop: ContainerProps) => prop.background = e.target.value)}
                className="w-12 h-9 border border-slate-200 rounded-md cursor-pointer"
                data-testid="input-container-background-color"
              />
              <input 
                type="text" 
                value={props.background || '#ffffff'}
                onChange={(e) => setProp((prop: ContainerProps) => prop.background = e.target.value)}
                className="flex-1 px-3 py-2 text-sm border border-slate-200 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                data-testid="input-container-background-hex"
              />
            </div>
          </div>
          <div>
            <label className="block text-xs font-medium text-slate-600 mb-1">Border Radius</label>
            <div className="flex items-center gap-2">
              <input 
                type="range" 
                min="0" 
                max="32" 
                value={props.borderRadius || 8}
                onChange={(e) => setProp((prop: ContainerProps) => prop.borderRadius = Number(e.target.value))}
                className="flex-1"
                data-testid="input-container-border-radius"
              />
              <span className="text-xs text-slate-500 w-8">{props.borderRadius || 8}px</span>
            </div>
          </div>
        </div>
      </div>

      <div>
        <h3 className="text-xs font-semibold text-slate-700 uppercase tracking-wide mb-3">Spacing</h3>
        <div className="grid grid-cols-2 gap-2">
          <div>
            <label className="block text-xs font-medium text-slate-600 mb-1">Margin Top</label>
            <input 
              type="number" 
              value={props.marginTop || 0}
              onChange={(e) => setProp((prop: ContainerProps) => prop.marginTop = Number(e.target.value))}
              className="w-full px-2 py-1 text-xs border border-slate-200 rounded focus:ring-1 focus:ring-blue-500 focus:border-transparent"
              data-testid="input-container-margin-top"
            />
          </div>
          <div>
            <label className="block text-xs font-medium text-slate-600 mb-1">Margin Bottom</label>
            <input 
              type="number" 
              value={props.marginBottom || 16}
              onChange={(e) => setProp((prop: ContainerProps) => prop.marginBottom = Number(e.target.value))}
              className="w-full px-2 py-1 text-xs border border-slate-200 rounded focus:ring-1 focus:ring-blue-500 focus:border-transparent"
              data-testid="input-container-margin-bottom"
            />
          </div>
        </div>
      </div>
    </div>
  );
};

(Container as any).craft = {
  displayName: 'Container',
  props: { 
    padding: 24, 
    background: '#ffffff', 
    align: 'left',
    borderRadius: 8,
    marginTop: 0,
    marginBottom: 16
  },
  related: {
    settings: ContainerSettings
  },
  rules: { 
    canDrag: () => true, 
    canMoveIn: () => true 
  }
};
