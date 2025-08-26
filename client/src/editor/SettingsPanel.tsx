import { useEditor, NodeProvider } from '@craftjs/core';
import { Copy, Trash2, MousePointer } from 'lucide-react';

const SelectedInfo = ({ nodeId }: { nodeId: string }) => {
  const { actions: editorActions, query } = useEditor();
  
  const node = query.node(nodeId).get();
  const name = node?.data.custom?.displayName || node?.data.displayName || 'Unknown';
  const related = node?.related;
  const Settings = related && typeof related === 'object' ? (related as any)?.settings : null;

  const duplicateElement = () => {
    console.log('Duplicate functionality not yet implemented');
  };

  const deleteElement = () => {
    editorActions.delete(nodeId);
  };

  return (
    <div className="space-y-2" data-testid="selected-element-info">
      <div className="flex items-center gap-3 mb-3 p-4 border-b border-slate-100">
        <div className="w-8 h-8 bg-purple-100 rounded-md flex items-center justify-center">
          <MousePointer className="h-4 w-4 text-purple-600" />
        </div>
        <div>
          <div className="text-sm font-medium text-slate-800" data-testid="text-element-name">{name}</div>
          <div className="text-xs text-slate-500" data-testid="text-element-id">{nodeId}</div>
        </div>
      </div>
      
      <div className="p-4">
        {Settings ? (
          <NodeProvider id={nodeId}>
            <Settings />
          </NodeProvider>
        ) : (
          <div className="text-sm text-slate-500" data-testid="text-no-settings">No settings available</div>
        )}
      </div>

      <div className="p-4 border-t border-slate-100 mt-auto">
        <div className="flex gap-2">
          <button 
            onClick={duplicateElement}
            className="flex items-center justify-center flex-1 px-3 py-2 text-xs font-medium text-slate-700 bg-slate-100 hover:bg-slate-200 rounded-md transition-colors"
            data-testid="button-duplicate-element"
          >
            <Copy className="h-3 w-3 mr-1" />
            Duplicate
          </button>
          <button 
            onClick={deleteElement}
            className="flex items-center justify-center flex-1 px-3 py-2 text-xs font-medium text-red-700 bg-red-50 hover:bg-red-100 rounded-md transition-colors"
            data-testid="button-delete-element"
          >
            <Trash2 className="h-3 w-3 mr-1" />
            Delete
          </button>
        </div>
      </div>
    </div>
  );
};

export const SettingsPanel = () => {
  const { selected } = useEditor((state) => {
    const selected = state.events.selected;
    return { selected: selected.size ? Array.from(selected)[0] : null };
  });

  return (
    <aside className="w-72 bg-white border-l border-slate-200 flex flex-col" data-testid="settings-panel">
      <div className="p-4 border-b border-slate-100">
        <h2 className="text-sm font-semibold text-slate-800 uppercase tracking-wide">Properties</h2>
      </div>

      <div className="flex-1 overflow-y-auto">
        {selected ? (
          <SelectedInfo nodeId={selected} />
        ) : (
          <div className="flex-1 flex items-center justify-center p-4" data-testid="no-selection-state">
            <div className="text-center">
              <MousePointer className="h-8 w-8 text-slate-300 mx-auto mb-2" />
              <p className="text-slate-500 text-sm">Select an element to edit its properties</p>
            </div>
          </div>
        )}
      </div>
    </aside>
  );
};
