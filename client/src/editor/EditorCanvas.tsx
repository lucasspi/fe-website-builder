import { Editor, Frame, Element } from '@craftjs/core';
import { resolver } from './elements';
import { Container, Text } from './elements';
import { Sidebar } from './Sidebar';
import { Topbar } from './Topbar';
import { SettingsPanel } from './SettingsPanel';
import { usePages } from '../store/pages';
import { useEffect, useState } from 'react';

export const EditorCanvas = () => {
  const { loadFromStorage } = usePages();
  const [viewMode, setViewMode] = useState<'desktop' | 'tablet' | 'mobile'>('desktop');
  const [zoom, setZoom] = useState(100);

  useEffect(() => {
    loadFromStorage();
  }, [loadFromStorage]);

  // Calculate canvas dimensions based on view mode
  const getCanvasDimensions = () => {
    switch (viewMode) {
      case 'mobile':
        return { width: 375, height: 812, label: '375 × 812' };
      case 'tablet':
        return { width: 768, height: 1024, label: '768 × 1024' };
      case 'desktop':
      default:
        return { width: 1200, height: 800, label: '1200 × 800' };
    }
  };

  const dimensions = getCanvasDimensions();
  const scaleTransform = `scale(${zoom / 100})`;

  return (
    <div className="h-screen flex flex-col" data-testid="editor-canvas">
      <Editor resolver={resolver}>
        <Topbar 
          viewMode={viewMode}
          setViewMode={setViewMode}
          zoom={zoom}
          setZoom={setZoom}
        />
        <div className="flex flex-1">
          <Sidebar />
          
          {/* Canvas Area */}
          <main className="flex-1 bg-slate-50 relative overflow-hidden">
            {/* Canvas Header */}
            <div className="h-12 bg-white border-b border-slate-200 flex items-center px-4 gap-3">
              <div className="text-xs text-slate-500">
                Canvas: <span data-testid="text-canvas-dimensions">{dimensions.label}</span>
              </div>
              <div className="text-xs text-slate-500">
                View: <span className="font-medium capitalize">{viewMode}</span>
              </div>
              <div className="text-xs text-slate-500">
                Zoom: <span className="font-medium">{zoom}%</span>
              </div>
            </div>

            {/* Canvas Content */}
            <div className="h-[calc(100%-3rem)] p-6 overflow-auto grid-pattern">
              <div className="flex justify-center items-start">
                <div 
                  className="bg-white shadow-lg rounded-lg relative transition-all duration-300" 
                  style={{ 
                    width: `${dimensions.width}px`,
                    minHeight: `${dimensions.height}px`,
                    transform: scaleTransform,
                    transformOrigin: 'top center'
                  }}
                  data-testid="canvas-frame"
                >
                  <Frame>
                    <Element is={Container} canvas padding={24} background="#ffffff">
                      <Text text="Welcome to your page" fontSize={24} fontWeight="bold" />
                      <Text text="This is a sample paragraph. Click to edit or drag new elements from the sidebar." fontSize={16} />
                    </Element>
                  </Frame>
                </div>
              </div>
            </div>
          </main>
          
          <SettingsPanel />
        </div>
      </Editor>
    </div>
  );
};
