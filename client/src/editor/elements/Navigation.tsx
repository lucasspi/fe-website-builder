import { useNode } from '@craftjs/core';
import { useState } from 'react';
import { Menu, X, Plus, Trash2, ExternalLink } from 'lucide-react';

type NavLink = {
  id: string;
  label: string;
  href: string;
  isExternal?: boolean;
};

type NavigationProps = {
  logoText?: string;
  logoImage?: string;
  links?: NavLink[];
  background?: string;
  textColor?: string;
  hoverColor?: string;
  logoSize?: number;
  padding?: number;
  layout?: 'horizontal' | 'centered';
  showMobileMenu?: boolean;
};

export const Navigation = ({
  logoText = 'Your Logo',
  logoImage = '',
  links = [
    { id: '1', label: 'Home', href: '#home' },
    { id: '2', label: 'About', href: '#about' },
    { id: '3', label: 'Services', href: '#services' },
    { id: '4', label: 'Contact', href: '#contact' }
  ],
  background = '#ffffff',
  textColor = '#1f2937',
  hoverColor = '#3b82f6',
  logoSize = 24,
  padding = 16,
  layout = 'horizontal',
  showMobileMenu = true
}: NavigationProps) => {
  const { connectors: { connect, drag }, selected, hovered } = useNode((state) => ({
    selected: state.events.selected,
    hovered: state.events.hovered,
  }));

  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleLinkClick = (e: React.MouseEvent, href: string) => {
    e.preventDefault();
    console.log('Navigation link clicked:', href);
  };

  const LogoSection = () => (
    <div className="flex items-center gap-2">
      {logoImage && (
        <img 
          src={logoImage} 
          alt="Logo" 
          className="object-contain"
          style={{ height: `${logoSize}px` }}
        />
      )}
      {logoText && (
        <span 
          className="font-bold"
          style={{ 
            color: textColor,
            fontSize: `${logoSize}px`
          }}
        >
          {logoText}
        </span>
      )}
    </div>
  );

  const NavLinks = ({ mobile = false }: { mobile?: boolean }) => (
    <div className={mobile ? 'flex flex-col space-y-4' : 'flex items-center space-x-6'}>
      {links.map((link) => (
        <a
          key={link.id}
          href={link.href}
          onClick={(e) => handleLinkClick(e, link.href)}
          className={`flex items-center gap-1 font-medium transition-colors hover:opacity-80 ${
            mobile ? 'py-2' : ''
          }`}
          style={{ color: textColor }}
          data-testid={`nav-link-${link.id}`}
        >
          {link.label}
          {link.isExternal && <ExternalLink className="h-3 w-3" />}
        </a>
      ))}
    </div>
  );

  return (
    <nav
      ref={ref => connect(drag(ref!))}
      className={`relative w-full ${selected ? 'craft-selected' : hovered ? 'craft-hovered' : ''}`}
      style={{ 
        background,
        padding: `${padding}px`
      }}
      data-testid="navigation-element"
    >
      {layout === 'horizontal' ? (
        <div className="flex items-center justify-between">
          <LogoSection />
          
          {/* Desktop Navigation */}
          <div className="hidden md:block">
            <NavLinks />
          </div>
          
          {/* Mobile Menu Button */}
          {showMobileMenu && (
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="md:hidden p-2"
              style={{ color: textColor }}
              data-testid="mobile-menu-button"
            >
              {mobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          )}
        </div>
      ) : (
        /* Centered Layout */
        <div className="text-center space-y-4">
          <div className="flex justify-center">
            <LogoSection />
          </div>
          <div className="hidden md:flex justify-center">
            <NavLinks />
          </div>
          
          {/* Mobile Menu Button for Centered Layout */}
          {showMobileMenu && (
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="md:hidden mx-auto block p-2"
              style={{ color: textColor }}
              data-testid="mobile-menu-button-centered"
            >
              {mobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          )}
        </div>
      )}
      
      {/* Mobile Menu */}
      {showMobileMenu && mobileMenuOpen && (
        <div 
          className="md:hidden mt-4 pt-4 border-t"
          style={{ borderColor: textColor + '20' }}
          data-testid="mobile-menu"
        >
          <NavLinks mobile />
        </div>
      )}
    </nav>
  );
};

const NavigationSettings = () => {
  const { actions: { setProp }, props } = useNode((node) => ({
    props: node.data.props
  }));

  const addLink = () => {
    const newLink: NavLink = {
      id: Date.now().toString(),
      label: 'New Link',
      href: '#new-link',
      isExternal: false
    };
    setProp((prop: NavigationProps) => {
      prop.links = [...(prop.links || []), newLink];
    });
  };

  const removeLink = (id: string) => {
    setProp((prop: NavigationProps) => {
      prop.links = (prop.links || []).filter(link => link.id !== id);
    });
  };

  const updateLink = (id: string, field: keyof NavLink, value: string | boolean) => {
    setProp((prop: NavigationProps) => {
      prop.links = (prop.links || []).map(link => 
        link.id === id ? { ...link, [field]: value } : link
      );
    });
  };

  return (
    <div className="space-y-4">
      <div>
        <h3 className="text-xs font-semibold text-slate-700 uppercase tracking-wide mb-3">Logo</h3>
        <div className="space-y-3">
          <div>
            <label className="block text-xs font-medium text-slate-600 mb-1">Logo Text</label>
            <input 
              type="text"
              value={props.logoText || 'Your Logo'}
              onChange={(e) => setProp((prop: NavigationProps) => prop.logoText = e.target.value)}
              className="w-full px-3 py-2 text-sm border border-slate-200 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              data-testid="input-logo-text"
            />
          </div>
          <div>
            <label className="block text-xs font-medium text-slate-600 mb-1">Logo Image URL</label>
            <input 
              type="url"
              value={props.logoImage || ''}
              onChange={(e) => setProp((prop: NavigationProps) => prop.logoImage = e.target.value)}
              className="w-full px-3 py-2 text-sm border border-slate-200 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              placeholder="https://example.com/logo.png"
              data-testid="input-logo-image"
            />
          </div>
          <div>
            <label className="block text-xs font-medium text-slate-600 mb-1">Logo Size</label>
            <input 
              type="number"
              value={props.logoSize || 24}
              onChange={(e) => setProp((prop: NavigationProps) => prop.logoSize = Number(e.target.value))}
              className="w-full px-3 py-2 text-sm border border-slate-200 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              min="12"
              max="64"
              data-testid="input-logo-size"
            />
          </div>
        </div>
      </div>

      <div>
        <h3 className="text-xs font-semibold text-slate-700 uppercase tracking-wide mb-3">Navigation Links</h3>
        <div className="space-y-3">
          {(props.links || []).map((link: NavLink, index: number) => (
            <div key={link.id} className="p-3 border border-slate-200 rounded-md bg-slate-50">
              <div className="flex items-center justify-between mb-2">
                <span className="text-xs font-medium text-slate-600">Link {index + 1}</span>
                <button
                  onClick={() => removeLink(link.id)}
                  className="p-1 text-red-500 hover:text-red-700 hover:bg-red-50 rounded"
                  data-testid={`button-remove-link-${link.id}`}
                >
                  <Trash2 className="h-3 w-3" />
                </button>
              </div>
              <div className="space-y-2">
                <div>
                  <label className="block text-xs font-medium text-slate-600 mb-1">Label</label>
                  <input 
                    type="text"
                    value={link.label}
                    onChange={(e) => updateLink(link.id, 'label', e.target.value)}
                    className="w-full px-2 py-1 text-sm border border-slate-200 rounded focus:ring-1 focus:ring-blue-500 focus:border-transparent"
                    data-testid={`input-link-label-${link.id}`}
                  />
                </div>
                <div>
                  <label className="block text-xs font-medium text-slate-600 mb-1">URL/Href</label>
                  <input 
                    type="text"
                    value={link.href}
                    onChange={(e) => updateLink(link.id, 'href', e.target.value)}
                    className="w-full px-2 py-1 text-sm border border-slate-200 rounded focus:ring-1 focus:ring-blue-500 focus:border-transparent"
                    placeholder="#section or https://example.com"
                    data-testid={`input-link-href-${link.id}`}
                  />
                </div>
                <div className="flex items-center gap-2">
                  <input 
                    type="checkbox"
                    checked={link.isExternal || false}
                    onChange={(e) => updateLink(link.id, 'isExternal', e.target.checked)}
                    className="w-3 h-3 text-blue-600 border-slate-300 rounded focus:ring-blue-500"
                    data-testid={`checkbox-link-external-${link.id}`}
                  />
                  <label className="text-xs text-slate-600">External link</label>
                </div>
              </div>
            </div>
          ))}
          
          <button
            onClick={addLink}
            className="flex items-center justify-center w-full px-3 py-2 text-sm font-medium text-blue-600 bg-blue-50 hover:bg-blue-100 rounded-md transition-colors"
            data-testid="button-add-nav-link"
          >
            <Plus className="h-3 w-3 mr-1" />
            Add Navigation Link
          </button>
        </div>
      </div>

      <div>
        <h3 className="text-xs font-semibold text-slate-700 uppercase tracking-wide mb-3">Layout</h3>
        <div className="space-y-3">
          <div>
            <label className="block text-xs font-medium text-slate-600 mb-1">Layout Style</label>
            <select 
              value={props.layout || 'horizontal'}
              onChange={(e) => setProp((prop: NavigationProps) => prop.layout = e.target.value as any)}
              className="w-full px-3 py-2 text-sm border border-slate-200 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              data-testid="select-nav-layout"
            >
              <option value="horizontal">Horizontal</option>
              <option value="centered">Centered</option>
            </select>
          </div>
          
          <div>
            <label className="block text-xs font-medium text-slate-600 mb-1">Padding</label>
            <input 
              type="number"
              value={props.padding || 16}
              onChange={(e) => setProp((prop: NavigationProps) => prop.padding = Number(e.target.value))}
              className="w-full px-3 py-2 text-sm border border-slate-200 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              data-testid="input-nav-padding"
            />
          </div>
          
          <div className="flex items-center gap-2">
            <input 
              type="checkbox"
              checked={props.showMobileMenu !== false}
              onChange={(e) => setProp((prop: NavigationProps) => prop.showMobileMenu = e.target.checked)}
              className="w-3 h-3 text-blue-600 border-slate-300 rounded focus:ring-blue-500"
              data-testid="checkbox-mobile-menu"
            />
            <label className="text-xs text-slate-600">Show mobile menu</label>
          </div>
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
                onChange={(e) => setProp((prop: NavigationProps) => prop.background = e.target.value)}
                className="w-8 h-8 border border-slate-200 rounded cursor-pointer"
                data-testid="input-nav-background"
              />
              <input 
                type="text"
                value={props.background || '#ffffff'}
                onChange={(e) => setProp((prop: NavigationProps) => prop.background = e.target.value)}
                className="flex-1 px-2 py-1 text-sm border border-slate-200 rounded focus:ring-1 focus:ring-blue-500 focus:border-transparent"
                placeholder="#ffffff"
              />
            </div>
          </div>
          
          <div>
            <label className="block text-xs font-medium text-slate-600 mb-1">Text Color</label>
            <div className="flex items-center gap-2">
              <input 
                type="color"
                value={props.textColor || '#1f2937'}
                onChange={(e) => setProp((prop: NavigationProps) => prop.textColor = e.target.value)}
                className="w-8 h-8 border border-slate-200 rounded cursor-pointer"
                data-testid="input-nav-text-color"
              />
              <input 
                type="text"
                value={props.textColor || '#1f2937'}
                onChange={(e) => setProp((prop: NavigationProps) => prop.textColor = e.target.value)}
                className="flex-1 px-2 py-1 text-sm border border-slate-200 rounded focus:ring-1 focus:ring-blue-500 focus:border-transparent"
                placeholder="#1f2937"
              />
            </div>
          </div>
          
          <div>
            <label className="block text-xs font-medium text-slate-600 mb-1">Hover Color</label>
            <div className="flex items-center gap-2">
              <input 
                type="color"
                value={props.hoverColor || '#3b82f6'}
                onChange={(e) => setProp((prop: NavigationProps) => prop.hoverColor = e.target.value)}
                className="w-8 h-8 border border-slate-200 rounded cursor-pointer"
                data-testid="input-nav-hover-color"
              />
              <input 
                type="text"
                value={props.hoverColor || '#3b82f6'}
                onChange={(e) => setProp((prop: NavigationProps) => prop.hoverColor = e.target.value)}
                className="flex-1 px-2 py-1 text-sm border border-slate-200 rounded focus:ring-1 focus:ring-blue-500 focus:border-transparent"
                placeholder="#3b82f6"
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

Navigation.craft = {
  displayName: 'Navigation',
  props: {
    logoText: 'Your Logo',
    logoImage: '',
    links: [
      { id: '1', label: 'Home', href: '#home' },
      { id: '2', label: 'About', href: '#about' },
      { id: '3', label: 'Services', href: '#services' },
      { id: '4', label: 'Contact', href: '#contact' }
    ],
    background: '#ffffff',
    textColor: '#1f2937',
    hoverColor: '#3b82f6',
    logoSize: 24,
    padding: 16,
    layout: 'horizontal',
    showMobileMenu: true
  },
  related: {
    settings: NavigationSettings
  }
};