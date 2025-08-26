import { useEditor } from '@craftjs/core';
import { usePages } from '../store/pages';
import { download } from '../utils/download';
import { upload } from '../utils/upload';
import { useState } from 'react';
import { 
  FileText, 
  Plus, 
  Save, 
  FolderOpen, 
  Download, 
  Upload, 
  Eye, 
  Minus, 
  Plus as PlusIcon,
  Undo,
  Redo,
  Monitor,
  Tablet,
  Smartphone
} from 'lucide-react';
import { useToast } from '@/hooks/use-toast';

export const Topbar = ({ 
  viewMode, 
  setViewMode, 
  zoom, 
  setZoom 
}: { 
  viewMode: 'desktop' | 'tablet' | 'mobile';
  setViewMode: (mode: 'desktop' | 'tablet' | 'mobile') => void;
  zoom: number;
  setZoom: (zoom: number) => void;
}) => {
  const { actions, query, canUndo, canRedo } = useEditor((state) => ({
    canUndo: state.options.enabled,
    canRedo: state.options.enabled
  }));
  
  const { pages, currentId, setCurrent, upsert } = usePages();
  const { toast } = useToast();

  const currentPage = pages.find(p => p.id === currentId);

  const save = () => {
    try {
      const json = query.serialize();
      upsert({ id: currentId, name: currentPage?.name || currentId, json });
      toast({
        title: "Page saved",
        description: "Your changes have been saved successfully.",
      });
    } catch (error) {
      toast({
        title: "Save failed",
        description: "There was an error saving your page.",
        variant: "destructive",
      });
    }
  };

  const load = (json?: string) => { 
    if (json) {
      try {
        actions.deserialize(json);
        toast({
          title: "Page loaded",
          description: "Page has been loaded successfully.",
        });
      } catch (error) {
        toast({
          title: "Load failed",
          description: "There was an error loading the page.",
          variant: "destructive",
        });
      }
    }
  };

  const exportJson = () => {
    try {
      const json = query.serialize();
      download(`${currentId}.json`, json);
      toast({
        title: "Export successful",
        description: "Page has been exported as JSON.",
      });
    } catch (error) {
      toast({
        title: "Export failed",
        description: "There was an error exporting the page.",
        variant: "destructive",
      });
    }
  };

  const importJson = async () => {
    try {
      const text = await upload();
      if (text) {
        load(text);
      }
    } catch (error) {
      toast({
        title: "Import failed",
        description: "There was an error importing the file.",
        variant: "destructive",
      });
    }
  };

  const addNewPage = () => {
    const newId = `page-${Date.now()}`;
    upsert({ id: newId, name: `Page ${pages.length + 1}`, json: '' });
    setCurrent(newId);
  };

  const handlePageChange = (pageId: string) => {
    // Save current page before switching
    const json = query.serialize();
    upsert({ id: currentId, name: currentPage?.name || currentId, json });
    
    // Switch to new page
    setCurrent(pageId);
    const newPage = pages.find(p => p.id === pageId);
    if (newPage?.json) {
      load(newPage.json);
    } else {
      // Load empty page
      actions.deserialize('');
    }
  };

  const handleZoomChange = (delta: number) => {
    const newZoom = Math.max(25, Math.min(200, zoom + delta));
    setZoom(newZoom);
  };

  const preview = () => {
    window.open('#', '_blank');
  };

  return (
    <header className="h-14 bg-white border-b border-slate-200 flex items-center px-4 gap-3 relative z-10" data-testid="topbar">
      {/* Page Selector */}
      <div className="flex items-center gap-2">
        <FileText className="h-4 w-4 text-slate-500" />
        <select 
          value={currentId} 
          onChange={(e) => handlePageChange(e.target.value)}
          className="border border-slate-200 rounded-md px-3 py-1.5 text-sm font-medium focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          data-testid="select-page"
        >
          {pages.map(p => (
            <option key={p.id} value={p.id}>{p.name}</option>
          ))}
        </select>
        <button 
          onClick={addNewPage}
          className="p-1.5 text-slate-400 hover:text-slate-600 hover:bg-slate-100 rounded-md transition-colors"
          data-testid="button-add-page"
        >
          <Plus className="h-3 w-3" />
        </button>
      </div>

      <div className="h-6 w-px bg-slate-200"></div>

      {/* Actions */}
      <div className="flex items-center gap-2">
        <button 
          onClick={save}
          className="flex items-center px-3 py-1.5 text-sm font-medium text-white bg-green-600 hover:bg-green-700 rounded-md transition-colors"
          data-testid="button-save"
        >
          <Save className="h-3 w-3 mr-1.5" />
          Save
        </button>
        <button 
          onClick={() => load(currentPage?.json)}
          className="flex items-center px-3 py-1.5 text-sm font-medium text-slate-700 bg-white border border-slate-200 hover:bg-slate-50 rounded-md transition-colors"
          data-testid="button-load"
        >
          <FolderOpen className="h-3 w-3 mr-1.5" />
          Load
        </button>
        <button 
          onClick={exportJson}
          className="flex items-center px-3 py-1.5 text-sm font-medium text-slate-700 bg-white border border-slate-200 hover:bg-slate-50 rounded-md transition-colors"
          data-testid="button-export"
        >
          <Download className="h-3 w-3 mr-1.5" />
          Export
        </button>
        <button 
          onClick={importJson}
          className="flex items-center px-3 py-1.5 text-sm font-medium text-slate-700 bg-white border border-slate-200 hover:bg-slate-50 rounded-md transition-colors"
          data-testid="button-import"
        >
          <Upload className="h-3 w-3 mr-1.5" />
          Import
        </button>
      </div>

      <div className="flex-1"></div>

      {/* Canvas Controls */}
      <div className="flex items-center gap-2">
        <div className="flex items-center gap-1 px-2 py-1 bg-slate-100 rounded-md">
          <button 
            onClick={() => console.log('Undo functionality to be implemented')}
            disabled={!canUndo}
            className="p-1 hover:bg-white rounded text-slate-600 disabled:opacity-50 disabled:cursor-not-allowed"
            data-testid="button-undo"
          >
            <Undo className="h-3 w-3" />
          </button>
          <button 
            onClick={() => console.log('Redo functionality to be implemented')}
            disabled={!canRedo}
            className="p-1 hover:bg-white rounded text-slate-600 disabled:opacity-50 disabled:cursor-not-allowed"
            data-testid="button-redo"
          >
            <Redo className="h-3 w-3" />
          </button>
        </div>

        <div className="flex items-center gap-1">
          <button 
            onClick={() => setViewMode('desktop')}
            className={`flex items-center px-2 py-1 text-xs font-medium rounded-md transition-colors ${
              viewMode === 'desktop' 
                ? 'text-blue-600 bg-blue-50 border border-blue-200' 
                : 'text-slate-600 hover:bg-slate-100'
            }`}
            data-testid="button-view-desktop"
          >
            <Monitor className="h-3 w-3 mr-1" />
            Desktop
          </button>
          <button 
            onClick={() => setViewMode('tablet')}
            className={`flex items-center px-2 py-1 text-xs font-medium rounded-md transition-colors ${
              viewMode === 'tablet' 
                ? 'text-blue-600 bg-blue-50 border border-blue-200' 
                : 'text-slate-600 hover:bg-slate-100'
            }`}
            data-testid="button-view-tablet"
          >
            <Tablet className="h-3 w-3 mr-1" />
            Tablet
          </button>
          <button 
            onClick={() => setViewMode('mobile')}
            className={`flex items-center px-2 py-1 text-xs font-medium rounded-md transition-colors ${
              viewMode === 'mobile' 
                ? 'text-blue-600 bg-blue-50 border border-blue-200' 
                : 'text-slate-600 hover:bg-slate-100'
            }`}
            data-testid="button-view-mobile"
          >
            <Smartphone className="h-3 w-3 mr-1" />
            Mobile
          </button>
        </div>
      </div>

      {/* Right Actions */}
      <div className="flex items-center gap-2">
        <div className="flex items-center gap-1 px-2 py-1 bg-slate-100 rounded-md">
          <span className="text-xs text-slate-600">Zoom:</span>
          <button 
            onClick={() => handleZoomChange(-25)}
            className="p-1 hover:bg-white rounded text-slate-600"
            data-testid="button-zoom-out"
          >
            <Minus className="h-3 w-3" />
          </button>
          <span className="text-xs font-medium text-slate-700 px-2" data-testid="text-zoom-level">{zoom}%</span>
          <button 
            onClick={() => handleZoomChange(25)}
            className="p-1 hover:bg-white rounded text-slate-600"
            data-testid="button-zoom-in"
          >
            <PlusIcon className="h-3 w-3" />
          </button>
        </div>
        <button 
          onClick={preview}
          className="flex items-center px-3 py-1.5 text-sm font-medium text-white bg-blue-600 hover:bg-blue-700 rounded-md transition-colors"
          data-testid="button-preview"
        >
          <Eye className="h-3 w-3 mr-1.5" />
          Preview
        </button>
      </div>
    </header>
  );
};
