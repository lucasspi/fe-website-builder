import { Editor, Frame, Element } from '@craftjs/core';
import { resolver } from './elements';
import { Container, Text } from './elements';
import { Sidebar } from './Sidebar';
import { Topbar } from './Topbar';
import { SettingsPanel } from './SettingsPanel';
import { usePages } from '../store/pages';
import { useEffect } from 'react';

export const EditorCanvas = () => {
  const { loadFromStorage } = usePages();

  useEffect(() => {
    loadFromStorage();
  }, [loadFromStorage]);

  return (
    <div className="h-screen flex flex-col" data-testid="editor-canvas">
      <Editor resolver={resolver}>
        <Topbar />
        <div className="flex flex-1">
          <Sidebar />
          
          {/* Canvas Area */}
          <main className="flex-1 bg-slate-50 relative overflow-hidden">
            {/* Canvas Header */}
            <div className="h-12 bg-white border-b border-slate-200 flex items-center px-4 gap-3">
              <div className="text-xs text-slate-500">
                Canvas: <span data-testid="text-canvas-dimensions">1200 × 800</span>
              </div>
            </div>

            {/* Canvas Content */}
            <div className="h-[calc(100%-3rem)] p-6 overflow-auto grid-pattern">
              <div className="max-w-6xl mx-auto">
                <div className="bg-white shadow-lg rounded-lg min-h-[600px] relative" data-testid="canvas-frame">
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
