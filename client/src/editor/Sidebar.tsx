import { Element, useEditor } from '@craftjs/core';
import { Container, Text, Button, Image, FAQ, Navigation, PoorHero, Hero } from './elements';
import { Square, Type, MousePointer, ImageIcon, Columns, Grid3X3, HelpCircle, Menu, Star, Sparkles } from 'lucide-react';

const DraggableItem = ({ 
  children, 
  icon, 
  title, 
  description 
}: { 
  children: React.ReactNode;
  icon: React.ReactNode;
  title: string;
  description: string;
}) => {
  const { connectors } = useEditor();
  
  return (
    <div 
      ref={ref => connectors.create(ref!, children as any)}
      className="group cursor-move"
      data-testid={`draggable-${title.toLowerCase()}`}
    >
      <div className="p-3 border border-slate-200 rounded-lg hover:border-blue-500 hover:bg-blue-50 transition-all duration-200 group-active:scale-95">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 bg-purple-100 rounded-md flex items-center justify-center">
            {icon}
          </div>
          <div>
            <div className="text-sm font-medium text-slate-800">{title}</div>
            <div className="text-xs text-slate-500">{description}</div>
          </div>
        </div>
      </div>
    </div>
  );
};

export const Sidebar = () => {
  return (
    <aside className="w-64 bg-white border-r border-slate-200 flex flex-col" data-testid="sidebar">
      <div className="p-4 border-b border-slate-100">
        <h2 className="text-sm font-semibold text-slate-800 uppercase tracking-wide">Elements</h2>
      </div>
      
      <div className="flex-1 p-3 space-y-2 overflow-y-auto">
        <DraggableItem
          icon={<Square className="h-4 w-4 text-purple-600" />}
          title="Container"
          description="Layout wrapper"
        >
          <Element is={Container} canvas />
        </DraggableItem>

        <DraggableItem
          icon={<Type className="h-4 w-4 text-blue-600" />}
          title="Text"
          description="Text content"
        >
          <Text />
        </DraggableItem>

        <DraggableItem
          icon={<MousePointer className="h-4 w-4 text-green-600" />}
          title="Button"
          description="Call to action"
        >
          <Button />
        </DraggableItem>

        <DraggableItem
          icon={<ImageIcon className="h-4 w-4 text-amber-600" />}
          title="Image"
          description="Visual content"
        >
          <Image />
        </DraggableItem>

        <DraggableItem
          icon={<Star className="h-4 w-4 text-orange-600" />}
          title="PoorHero"
          description="Hero section"
        >
          <PoorHero />
        </DraggableItem>

        <DraggableItem
          icon={<Sparkles className="h-4 w-4 text-purple-600" />}
          title="Hero"
          description="Advanced hero section"
        >
          <Hero />
        </DraggableItem>

        <DraggableItem
          icon={<HelpCircle className="h-4 w-4 text-teal-600" />}
          title="FAQ"
          description="Expandable Q&A"
        >
          <FAQ />
        </DraggableItem>

        <DraggableItem
          icon={<Menu className="h-4 w-4 text-indigo-600" />}
          title="Navigation"
          description="Menu & logo bar"
        >
          <Navigation />
        </DraggableItem>

        <div className="pt-4 border-t border-slate-100 mt-4">
          <h3 className="text-xs font-semibold text-slate-700 uppercase tracking-wide mb-2">Layout</h3>
          <div className="space-y-2">
            <DraggableItem
              icon={<Columns className="h-3 w-3 text-slate-500" />}
              title="2 Columns"
              description=""
            >
              <Element is={Container} canvas>
                <div className="grid grid-cols-2 gap-4">
                  <Element is={Container} canvas />
                  <Element is={Container} canvas />
                </div>
              </Element>
            </DraggableItem>
            
            <DraggableItem
              icon={<Grid3X3 className="h-3 w-3 text-slate-500" />}
              title="Grid"
              description=""
            >
              <Element is={Container} canvas>
                <div className="grid grid-cols-3 gap-4">
                  <Element is={Container} canvas />
                  <Element is={Container} canvas />
                  <Element is={Container} canvas />
                </div>
              </Element>
            </DraggableItem>
          </div>
        </div>
      </div>
    </aside>
  );
};
