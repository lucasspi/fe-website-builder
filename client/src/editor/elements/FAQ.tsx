import { useNode } from '@craftjs/core';
import { useState } from 'react';
import { ChevronDown, ChevronUp, Plus, Trash2 } from 'lucide-react';

type FAQItem = {
  id: string;
  question: string;
  answer: string;
};

type FAQProps = {
  title?: string;
  items?: FAQItem[];
  background?: string;
  padding?: number;
  borderRadius?: number;
  questionColor?: string;
  answerColor?: string;
  expandedColor?: string;
};

export const FAQ = ({
  title = 'Frequently Asked Questions',
  items = [
    {
      id: '1',
      question: 'What is this website builder?',
      answer: 'This is a drag-and-drop website builder that allows you to create beautiful websites without coding.'
    },
    {
      id: '2', 
      question: 'How do I add new elements?',
      answer: 'Simply drag elements from the sidebar on the left and drop them onto the canvas to add them to your page.'
    },
    {
      id: '3',
      question: 'Can I customize the design?',
      answer: 'Yes! Click on any element to see its properties panel where you can customize colors, fonts, spacing, and more.'
    }
  ],
  background = '#ffffff',
  padding = 24,
  borderRadius = 8,
  questionColor = '#1f2937',
  answerColor = '#6b7280',
  expandedColor = '#f3f4f6'
}: FAQProps) => {
  const { connectors: { connect, drag }, selected, hovered } = useNode((state) => ({
    selected: state.events.selected,
    hovered: state.events.hovered,
  }));

  const [expandedItems, setExpandedItems] = useState<Set<string>>(new Set());

  const toggleExpanded = (id: string) => {
    const newExpanded = new Set(expandedItems);
    if (newExpanded.has(id)) {
      newExpanded.delete(id);
    } else {
      newExpanded.add(id);
    }
    setExpandedItems(newExpanded);
  };

  return (
    <div
      ref={ref => connect(drag(ref!))}
      className={`relative ${selected ? 'craft-selected' : hovered ? 'craft-hovered' : ''}`}
      style={{
        background,
        padding: `${padding}px`,
        borderRadius: `${borderRadius}px`,
      }}
      data-testid="faq-element"
    >
      {title && (
        <h2 
          className="text-2xl font-bold mb-6 text-center"
          style={{ color: questionColor }}
        >
          {title}
        </h2>
      )}
      
      <div className="space-y-3">
        {items.map((item) => {
          const isExpanded = expandedItems.has(item.id);
          
          return (
            <div 
              key={item.id}
              className="border border-slate-200 rounded-lg overflow-hidden transition-all duration-200"
              style={{ backgroundColor: isExpanded ? expandedColor : '#ffffff' }}
            >
              <button
                onClick={() => toggleExpanded(item.id)}
                className="w-full px-4 py-3 text-left flex items-center justify-between hover:bg-slate-50 transition-colors"
                data-testid={`faq-question-${item.id}`}
              >
                <span 
                  className="font-medium"
                  style={{ color: questionColor }}
                >
                  {item.question}
                </span>
                {isExpanded ? (
                  <ChevronUp className="h-5 w-5 text-slate-400" />
                ) : (
                  <ChevronDown className="h-5 w-5 text-slate-400" />
                )}
              </button>
              
              {isExpanded && (
                <div 
                  className="px-4 pb-3 border-t border-slate-100"
                  data-testid={`faq-answer-${item.id}`}
                >
                  <p 
                    className="leading-relaxed"
                    style={{ color: answerColor }}
                  >
                    {item.answer}
                  </p>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
};

const FAQSettings = () => {
  const { actions: { setProp }, props } = useNode((node) => ({
    props: node.data.props
  }));

  const addItem = () => {
    const newItem: FAQItem = {
      id: Date.now().toString(),
      question: 'New Question',
      answer: 'New Answer'
    };
    setProp((prop: FAQProps) => {
      prop.items = [...(prop.items || []), newItem];
    });
  };

  const removeItem = (id: string) => {
    setProp((prop: FAQProps) => {
      prop.items = (prop.items || []).filter(item => item.id !== id);
    });
  };

  const updateItem = (id: string, field: 'question' | 'answer', value: string) => {
    setProp((prop: FAQProps) => {
      prop.items = (prop.items || []).map(item => 
        item.id === id ? { ...item, [field]: value } : item
      );
    });
  };

  return (
    <div className="space-y-4">
      <div>
        <h3 className="text-xs font-semibold text-slate-700 uppercase tracking-wide mb-3">Content</h3>
        <div className="space-y-3">
          <div>
            <label className="block text-xs font-medium text-slate-600 mb-1">Title</label>
            <input 
              type="text"
              value={props.title || 'Frequently Asked Questions'}
              onChange={(e) => setProp((prop: FAQProps) => prop.title = e.target.value)}
              className="w-full px-3 py-2 text-sm border border-slate-200 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              data-testid="input-faq-title"
            />
          </div>
        </div>
      </div>

      <div>
        <h3 className="text-xs font-semibold text-slate-700 uppercase tracking-wide mb-3">FAQ Items</h3>
        <div className="space-y-3">
          {(props.items || []).map((item: FAQItem, index: number) => (
            <div key={item.id} className="p-3 border border-slate-200 rounded-md bg-slate-50">
              <div className="flex items-center justify-between mb-2">
                <span className="text-xs font-medium text-slate-600">Item {index + 1}</span>
                <button
                  onClick={() => removeItem(item.id)}
                  className="p-1 text-red-500 hover:text-red-700 hover:bg-red-50 rounded"
                  data-testid={`button-remove-faq-${item.id}`}
                >
                  <Trash2 className="h-3 w-3" />
                </button>
              </div>
              <div className="space-y-2">
                <div>
                  <label className="block text-xs font-medium text-slate-600 mb-1">Question</label>
                  <input 
                    type="text"
                    value={item.question}
                    onChange={(e) => updateItem(item.id, 'question', e.target.value)}
                    className="w-full px-2 py-1 text-sm border border-slate-200 rounded focus:ring-1 focus:ring-blue-500 focus:border-transparent"
                    data-testid={`input-faq-question-${item.id}`}
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-slate-600 mb-1">Answer</label>
                  <textarea 
                    value={item.answer}
                    onChange={(e) => updateItem(item.id, 'answer', e.target.value)}
                    className="w-full px-2 py-1 text-sm border border-slate-200 rounded focus:ring-1 focus:ring-blue-500 focus:border-transparent"
                    rows={2}
                    data-testid={`textarea-faq-answer-${item.id}`}
                  />
                </div>
              </div>
            </div>
          ))}
          
          <button
            onClick={addItem}
            className="flex items-center justify-center w-full px-3 py-2 text-sm font-medium text-blue-600 bg-blue-50 hover:bg-blue-100 rounded-md transition-colors"
            data-testid="button-add-faq-item"
          >
            <Plus className="h-3 w-3 mr-1" />
            Add FAQ Item
          </button>
        </div>
      </div>

      <div>
        <h3 className="text-xs font-semibold text-slate-700 uppercase tracking-wide mb-3">Appearance</h3>
        <div className="space-y-3">
          <div>
            <label className="block text-xs font-medium text-slate-600 mb-1">Background Color</label>
            <div className="flex items-center gap-2">
              <input 
                type="color"
                value={props.background || '#ffffff'}
                onChange={(e) => setProp((prop: FAQProps) => prop.background = e.target.value)}
                className="w-8 h-8 border border-slate-200 rounded cursor-pointer"
                data-testid="input-faq-background"
              />
              <input 
                type="text"
                value={props.background || '#ffffff'}
                onChange={(e) => setProp((prop: FAQProps) => prop.background = e.target.value)}
                className="flex-1 px-2 py-1 text-sm border border-slate-200 rounded focus:ring-1 focus:ring-blue-500 focus:border-transparent"
                placeholder="#ffffff"
              />
            </div>
          </div>
          
          <div>
            <label className="block text-xs font-medium text-slate-600 mb-1">Padding</label>
            <input 
              type="number"
              value={props.padding || 24}
              onChange={(e) => setProp((prop: FAQProps) => prop.padding = Number(e.target.value))}
              className="w-full px-3 py-2 text-sm border border-slate-200 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              data-testid="input-faq-padding"
            />
          </div>
          
          <div>
            <label className="block text-xs font-medium text-slate-600 mb-1">Border Radius</label>
            <input 
              type="number"
              value={props.borderRadius || 8}
              onChange={(e) => setProp((prop: FAQProps) => prop.borderRadius = Number(e.target.value))}
              className="w-full px-3 py-2 text-sm border border-slate-200 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              data-testid="input-faq-border-radius"
            />
          </div>
          
          <div>
            <label className="block text-xs font-medium text-slate-600 mb-1">Question Color</label>
            <div className="flex items-center gap-2">
              <input 
                type="color"
                value={props.questionColor || '#1f2937'}
                onChange={(e) => setProp((prop: FAQProps) => prop.questionColor = e.target.value)}
                className="w-8 h-8 border border-slate-200 rounded cursor-pointer"
                data-testid="input-faq-question-color"
              />
              <input 
                type="text"
                value={props.questionColor || '#1f2937'}
                onChange={(e) => setProp((prop: FAQProps) => prop.questionColor = e.target.value)}
                className="flex-1 px-2 py-1 text-sm border border-slate-200 rounded focus:ring-1 focus:ring-blue-500 focus:border-transparent"
                placeholder="#1f2937"
              />
            </div>
          </div>
          
          <div>
            <label className="block text-xs font-medium text-slate-600 mb-1">Answer Color</label>
            <div className="flex items-center gap-2">
              <input 
                type="color"
                value={props.answerColor || '#6b7280'}
                onChange={(e) => setProp((prop: FAQProps) => prop.answerColor = e.target.value)}
                className="w-8 h-8 border border-slate-200 rounded cursor-pointer"
                data-testid="input-faq-answer-color"
              />
              <input 
                type="text"
                value={props.answerColor || '#6b7280'}
                onChange={(e) => setProp((prop: FAQProps) => prop.answerColor = e.target.value)}
                className="flex-1 px-2 py-1 text-sm border border-slate-200 rounded focus:ring-1 focus:ring-blue-500 focus:border-transparent"
                placeholder="#6b7280"
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

FAQ.craft = {
  displayName: 'FAQ',
  props: {
    title: 'Frequently Asked Questions',
    items: [
      {
        id: '1',
        question: 'What is this website builder?',
        answer: 'This is a drag-and-drop website builder that allows you to create beautiful websites without coding.'
      },
      {
        id: '2', 
        question: 'How do I add new elements?',
        answer: 'Simply drag elements from the sidebar on the left and drop them onto the canvas to add them to your page.'
      },
      {
        id: '3',
        question: 'Can I customize the design?',
        answer: 'Yes! Click on any element to see its properties panel where you can customize colors, fonts, spacing, and more.'
      }
    ],
    background: '#ffffff',
    padding: 24,
    borderRadius: 8,
    questionColor: '#1f2937',
    answerColor: '#6b7280',
    expandedColor: '#f3f4f6'
  },
  related: {
    settings: FAQSettings
  }
};