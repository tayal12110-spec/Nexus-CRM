
import React, { useState, useEffect } from 'react';
import { 
  ChevronDown, Plus, Droplet, Settings, 
  X, ArrowLeft, Heart, Check, Sparkles,
  MoreHorizontal, ChevronRight, Trash2,
  HelpCircle, Circle, Calendar as CalendarIcon, Inbox as InboxIcon,
  Pencil, Hash, Tag, ArrowUp, ArrowDown, Copy, Link, HeartOff, CornerRightDown
} from 'lucide-react';
import { useData } from '../context/DataContext';
import { Filter, Label } from '../types';

const getColorName = (colorClass: string) => {
    if (colorClass.includes('#e2a03f')) return 'Orange';
    if (colorClass.includes('#de4c4a')) return 'Red';
    if (colorClass.includes('#9b8b7e')) return 'Taupe';
    if (colorClass.includes('blue')) return 'Blue';
    if (colorClass.includes('green')) return 'Green';
    return 'Charcoal';
};

const getColorClass = (colorName: string) => {
    switch (colorName) {
        case 'Orange': return 'text-[#e2a03f]';
        case 'Red': return 'text-[#de4c4a]';
        case 'Taupe': return 'text-[#9b8b7e]';
        case 'Blue': return 'text-blue-500';
        case 'Green': return 'text-green-500';
        default: return 'text-slate-400';
    }
};

const getColorHex = (colorName: string) => {
    switch (colorName) {
        case 'Orange': return '#e2a03f';
        case 'Red': return '#de4c4a';
        case 'Taupe': return '#9b8b7e';
        case 'Blue': return '#3b82f6';
        case 'Green': return '#22c55e';
        default: return '#94a3b8'; // Charcoal/Slate-400
    }
};

export const FiltersAndLabels = () => {
  const { 
    filters, labels, 
    toggleFilterFavorite, addFilter, updateFilter, deleteFilter,
    toggleLabelFavorite, addLabel, updateLabel, deleteLabel
  } = useData();
  
  const [view, setView] = useState<'main' | 'detail'>('main');
  const [itemType, setItemType] = useState<'filter' | 'label'>('filter');
  
  // Modal State
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);
  const [isColorDropdownOpen, setIsColorDropdownOpen] = useState(false); // Moved state to top level

  const [expandedSections, setExpandedSections] = useState({
    myFilters: true,
    labels: true
  });

  // Selection for Detail View
  const [selectedFilter, setSelectedFilter] = useState<Filter | null>(null);

  // Edit State
  const [editingId, setEditingId] = useState<string | null>(null);
  const [formData, setFormData] = useState({
    name: '',
    query: '',
    isFavorite: false,
    color: 'Charcoal'
  });
  
  // Menu State
  const [activeListMenuId, setActiveListMenuId] = useState<string | null>(null);

  // Close menus on click outside
  useEffect(() => {
    const handleClickOutside = () => {
        setActiveListMenuId(null);
    };
    document.addEventListener('click', handleClickOutside);
    return () => document.removeEventListener('click', handleClickOutside);
  }, []);

  const openAdd = (type: 'filter' | 'label') => {
      setItemType(type);
      setEditingId(null);
      setFormData({ name: '', query: '', isFavorite: false, color: 'Charcoal' });
      setIsColorDropdownOpen(false);
      setIsEditModalOpen(true);
  };

  const openEdit = (item: Filter | Label, type: 'filter' | 'label') => {
      setItemType(type);
      setEditingId(item.id);
      setFormData({
          name: item.name,
          query: (item as Filter).query || '', // Labels don't have queries
          isFavorite: item.isFavorite,
          color: getColorName(item.color)
      });
      setIsColorDropdownOpen(false);
      setIsEditModalOpen(true);
  };

  const openDetail = (filter: Filter) => {
      setSelectedFilter(filter);
      setView('detail');
  };

  const handleSave = () => {
      const colorClass = getColorClass(formData.color);
      
      if (itemType === 'filter') {
          if (editingId) {
              updateFilter(editingId, {
                  name: formData.name,
                  isFavorite: formData.isFavorite,
                  color: colorClass
              });
          } else {
              addFilter({
                  name: formData.name,
                  isFavorite: formData.isFavorite,
                  color: colorClass,
                  count: 0
              });
          }
      } else {
          // Label logic
          if (editingId) {
              updateLabel(editingId, {
                  name: formData.name,
                  isFavorite: formData.isFavorite,
                  color: colorClass
              });
          } else {
              addLabel({
                  name: formData.name,
                  isFavorite: formData.isFavorite,
                  color: colorClass,
                  count: 0
              });
          }
      }
      setIsEditModalOpen(false);
  };

  const renderDropdownMenu = (item: Filter | Label, type: 'filter' | 'label') => (
    <div className="absolute right-0 top-8 w-60 bg-white border border-slate-200 rounded-lg shadow-xl z-50 py-1.5 overflow-hidden animate-in fade-in zoom-in-95 duration-100 origin-top-right">
        <button className="w-full text-left px-4 py-2 text-[13px] text-slate-700 hover:bg-slate-50 flex items-center gap-3">
            <ArrowUp className="h-4 w-4 text-slate-400" /> Add {type} above
        </button>
        <button className="w-full text-left px-4 py-2 text-[13px] text-slate-700 hover:bg-slate-50 flex items-center gap-3">
            <ArrowDown className="h-4 w-4 text-slate-400" /> Add {type} below
        </button>
        
        <div className="h-px bg-slate-100 my-1" />
        
        <button 
            onClick={(e) => { 
                e.stopPropagation(); 
                openEdit(item, type);
                setActiveListMenuId(null);
            }}
            className="w-full text-left px-4 py-2 text-[13px] text-slate-700 hover:bg-slate-50 flex items-center gap-3"
        >
            <Pencil className="h-4 w-4 text-slate-400" /> Edit
        </button>
        
        <button 
            onClick={(e) => { 
                e.stopPropagation(); 
                if (type === 'filter') toggleFilterFavorite(item.id);
                else toggleLabelFavorite(item.id);
                setActiveListMenuId(null);
            }}
            className="w-full text-left px-4 py-2 text-[13px] text-slate-700 hover:bg-slate-50 flex items-center gap-3"
        >
            {item.isFavorite ? (
                 <><HeartOff className="h-4 w-4 text-slate-400" /> Remove from favorites</>
            ) : (
                 <><Heart className="h-4 w-4 text-slate-400" /> Add to favorites</>
            )}
        </button>

        {type === 'label' && (
            <button className="w-full text-left px-4 py-2 text-[13px] text-slate-700 hover:bg-slate-50 flex items-center gap-3">
                <CornerRightDown className="h-4 w-4 text-slate-400" /> Move to shared labels
            </button>
        )}

        {type === 'filter' && (
            <button className="w-full text-left px-4 py-2 text-[13px] text-slate-700 hover:bg-slate-50 flex items-center gap-3">
                <Copy className="h-4 w-4 text-slate-400" /> Duplicate
            </button>
        )}

        <button className="w-full text-left px-4 py-2 text-[13px] text-slate-700 hover:bg-slate-50 flex items-center gap-3">
            <Link className="h-4 w-4 text-slate-400" /> Copy link to {type}
        </button>
        
        <div className="h-px bg-slate-100 my-1" />
        
        <button 
            onClick={(e) => { 
                e.stopPropagation(); 
                if (type === 'filter') deleteFilter(item.id);
                else deleteLabel(item.id);
            }}
            className="w-full text-left px-4 py-2 text-[13px] text-[#de4c4a] hover:bg-red-50 flex items-center gap-3"
        >
            <Trash2 className="h-4 w-4" /> Delete
        </button>
    </div>
  );

  const renderEditModal = () => {
    if (!isEditModalOpen) return null;

    const colorOptions = [
      { name: 'Orange', value: 'text-[#e2a03f]' },
      { name: 'Red', value: 'text-[#de4c4a]' },
      { name: 'Taupe', value: 'text-[#9b8b7e]' },
      { name: 'Charcoal', value: 'text-slate-400' },
      { name: 'Blue', value: 'text-blue-500' },
      { name: 'Green', value: 'text-green-500' },
    ];

    const selectedColorHex = getColorHex(formData.color);
    const isLabel = itemType === 'label';

    return (
      <div className="fixed inset-0 z-[70] flex items-center justify-center p-4">
        {/* Backdrop */}
        <div className="absolute inset-0 bg-black/40 backdrop-blur-sm" onClick={() => setIsEditModalOpen(false)}></div>
        
        {/* Modal Card */}
        <div className="bg-white rounded-xl shadow-2xl w-full max-w-md overflow-hidden relative z-10 animate-in zoom-in-95 duration-200">
            {/* Header */}
            <div className="px-6 py-4 border-b border-slate-100 flex items-center justify-between">
                <div className="flex items-center gap-2">
                    <h2 className="text-lg font-bold text-slate-800">
                        {editingId ? `Edit ${isLabel ? 'label' : 'filter'}` : `Add ${isLabel ? 'label' : 'filter'}`}
                    </h2>
                    <HelpCircle className="h-4 w-4 text-slate-400 cursor-help" />
                </div>
                <button 
                    onClick={() => setIsEditModalOpen(false)}
                    className="text-slate-400 hover:text-slate-600 transition-colors"
                >
                    <X className="h-5 w-5" />
                </button>
            </div>

            {/* Body */}
            <div className="p-6 space-y-6">
                
                {/* Filter Assist Banner - Only for Filters */}
                {!isLabel && (
                    <div className="bg-slate-50 border border-slate-200 rounded-lg p-3 flex items-center justify-between">
                        <div className="flex gap-3">
                            <Sparkles className="h-5 w-5 text-[#c33838] mt-0.5" />
                            <div>
                                <h3 className="text-sm font-bold text-slate-800">Filter Assist</h3>
                                <p className="text-xs text-slate-500 mt-0.5 leading-relaxed max-w-xs">
                                    Describe the filter you want and we'll generate the query for you.
                                </p>
                            </div>
                        </div>
                        <button className="bg-[#de4c4a] hover:bg-[#c53727] text-white text-xs font-bold px-3 py-1.5 rounded transition-colors">
                            Try it
                        </button>
                    </div>
                )}

                {/* Name */}
                <div>
                    <label className="block text-sm font-bold text-slate-800 mb-1.5">Name</label>
                    <input 
                        type="text" 
                        value={formData.name}
                        onChange={(e) => setFormData({...formData, name: e.target.value})}
                        className="w-full border border-slate-300 rounded-lg px-3 py-2 text-sm focus:border-slate-400 focus:outline-none transition-colors text-slate-700"
                        maxLength={60}
                    />
                    <div className="text-[11px] text-slate-400 text-right mt-1">{formData.name.length}/60</div>
                </div>

                {/* Color */}
                <div className="relative">
                    <label className="block text-sm font-bold text-slate-800 mb-1.5">Color</label>
                    <button 
                        onClick={() => setIsColorDropdownOpen(!isColorDropdownOpen)}
                        className="w-full border border-slate-300 rounded-lg px-3 py-2 text-sm flex items-center justify-between bg-white hover:bg-slate-50 focus:outline-none"
                    >
                        <div className="flex items-center gap-2">
                            <div className="w-3 h-3 rounded-full" style={{ backgroundColor: selectedColorHex }}></div>
                            <span className="text-slate-700">{formData.color}</span>
                        </div>
                        <ChevronDown className="h-4 w-4 text-slate-400" />
                    </button>
                    
                    {isColorDropdownOpen && (
                        <div className="absolute top-full left-0 w-full mt-1 bg-white border border-slate-200 rounded-lg shadow-xl z-20 max-h-48 overflow-y-auto">
                            {colorOptions.map(opt => (
                                <div 
                                    key={opt.name}
                                    onClick={() => {
                                        setFormData({...formData, color: opt.name});
                                        setIsColorDropdownOpen(false);
                                    }}
                                    className="flex items-center gap-2 px-3 py-2.5 hover:bg-slate-50 cursor-pointer"
                                >
                                    <div className="w-3 h-3 rounded-full" style={{ backgroundColor: getColorHex(opt.name) }}></div>
                                    <span className="text-sm text-slate-700">{opt.name}</span>
                                    {formData.color === opt.name && <Check className="h-3 w-3 text-slate-600 ml-auto" />}
                                </div>
                            ))}
                        </div>
                    )}
                </div>

                {/* Favorites Toggle */}
                <div className="flex items-center justify-between pt-1">
                    <div className="flex items-center gap-3">
                        <div 
                            onClick={() => setFormData({...formData, isFavorite: !formData.isFavorite})}
                            className={`w-9 h-5 rounded-full p-0.5 cursor-pointer transition-colors relative ${formData.isFavorite ? 'bg-[#de4c4a]' : 'bg-slate-300'}`}
                        >
                            <div className={`w-4 h-4 bg-white rounded-full shadow-sm transition-transform duration-200 ${formData.isFavorite ? 'translate-x-4' : 'translate-x-0'}`} />
                        </div>
                        <span className="text-sm text-slate-700 cursor-pointer select-none" onClick={() => setFormData({...formData, isFavorite: !formData.isFavorite})}>
                            Add to favorites
                        </span>
                    </div>
                </div>

                {/* Query - Only for Filters */}
                {!isLabel && (
                    <div>
                        <label className="block text-sm font-bold text-slate-800 mb-1.5">Query</label>
                        <textarea 
                            value={formData.query}
                            onChange={(e) => setFormData({...formData, query: e.target.value})}
                            className="w-full border border-slate-300 rounded-lg px-3 py-2 text-sm focus:border-slate-400 focus:outline-none h-24 resize-none font-mono text-slate-600"
                            maxLength={1024}
                        />
                        <div className="text-[11px] text-slate-400 text-right mt-1">{formData.query.length}/1024</div>
                    </div>
                )}
            </div>

            {/* Footer */}
            <div className="px-6 py-4 border-t border-slate-100 flex justify-end gap-3 bg-slate-50/50">
                <button 
                    onClick={() => setIsEditModalOpen(false)}
                    className="px-4 py-2 bg-slate-100 text-slate-700 font-bold text-xs rounded hover:bg-slate-200 transition-colors"
                >
                    Cancel
                </button>
                <button 
                    onClick={handleSave}
                    disabled={!formData.name}
                    className="px-4 py-2 bg-[#de4c4a] text-white font-bold text-xs rounded hover:bg-[#c53727] transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                >
                    Save
                </button>
            </div>
        </div>
      </div>
    );
  };

  const renderMainView = () => (
    <div className="flex flex-col h-full bg-white text-slate-800 overflow-y-auto font-sans relative">
      {/* Header */}
      <div className="h-16 px-8 flex items-center gap-4 shrink-0">
        <h1 className="text-3xl font-bold text-slate-900">Filters & Labels</h1>
      </div>

      <div className="flex-1 px-6 py-2 space-y-6">
        
        {/* My Filters Section */}
        <div>
          <div 
            className="flex items-center justify-between py-2 px-2 cursor-pointer group hover:bg-slate-50 rounded-lg"
            onClick={() => setExpandedSections(prev => ({ ...prev, myFilters: !prev.myFilters }))}
          >
            <div className="flex items-center gap-3">
              <div className="text-slate-400">
                 {expandedSections.myFilters ? <ChevronDown className="h-4 w-4" /> : <ChevronRight className="h-4 w-4" />}
              </div>
              <div className="w-6 h-6 bg-[#e2a03f] rounded flex items-center justify-center text-white font-bold text-xs shadow-sm">V</div>
              <span className="text-[15px] font-bold text-slate-800">My Filters</span>
            </div>
            <div className="flex items-center gap-2">
              <button 
                onClick={(e) => { e.stopPropagation(); openAdd('filter'); }}
                className="text-slate-400 hover:text-slate-600 hover:bg-slate-200 p-1 rounded transition-colors"
              >
                <Plus className="h-5 w-5" />
              </button>
            </div>
          </div>

          {expandedSections.myFilters && (
            <div className="mt-1 ml-2">
              {filters.map(filter => (
                <div 
                    key={filter.id} 
                    className="flex items-center justify-between py-2 px-3 rounded-md hover:bg-slate-50 transition-colors cursor-pointer group relative min-h-[40px]"
                    onClick={() => openDetail(filter)}
                >
                  <div className="flex items-center gap-3">
                    <Droplet className={`h-4 w-4 ${filter.color}`} fill="currentColor" />
                    <span className="text-[14px] text-slate-700">{filter.name}</span>
                  </div>
                  
                  <div className="flex items-center">
                      <span className={`text-xs text-slate-400 font-light ${activeListMenuId === filter.id ? 'hidden' : 'group-hover:hidden'}`}>
                          {filter.count}
                      </span>
                      
                      <div className={`items-center gap-1 ${activeListMenuId === filter.id ? 'flex' : 'hidden group-hover:flex'}`}>
                          <button 
                            onClick={(e) => { e.stopPropagation(); openEdit(filter, 'filter'); }} 
                            className="text-slate-400 hover:text-slate-700 p-1 rounded hover:bg-slate-200"
                            title="Edit"
                          >
                              <Pencil className="h-4 w-4" />
                          </button>

                          <button 
                            onClick={(e) => { e.stopPropagation(); toggleFilterFavorite(filter.id); }}
                            className="text-slate-400 hover:text-slate-700 p-1 rounded hover:bg-slate-200"
                            title={filter.isFavorite ? "Remove from favorites" : "Add to favorites"}
                          >
                              {filter.isFavorite ? (
                                  <Heart className="h-4 w-4 text-[#de4c4a] fill-[#de4c4a]" />
                              ) : (
                                  <Heart className="h-4 w-4" />
                              )}
                          </button>

                          <div className="relative">
                              <button 
                                  onClick={(e) => { 
                                      e.stopPropagation(); 
                                      setActiveListMenuId(activeListMenuId === filter.id ? null : filter.id); 
                                  }} 
                                  className={`text-slate-400 hover:text-slate-700 p-1 rounded hover:bg-slate-200 ${activeListMenuId === filter.id ? 'bg-slate-200 text-slate-700' : ''}`}
                              >
                                  <MoreHorizontal className="h-4 w-4" />
                              </button>
                              {activeListMenuId === filter.id && renderDropdownMenu(filter, 'filter')}
                          </div>
                      </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Labels Section */}
        <div>
          <div 
            className="flex items-center justify-between py-2 px-2 cursor-pointer group hover:bg-slate-50 rounded-lg"
            onClick={() => setExpandedSections(prev => ({ ...prev, labels: !prev.labels }))}
          >
            <div className="flex items-center gap-3">
              <div className="text-slate-400">
                 {expandedSections.labels ? <ChevronDown className="h-4 w-4" /> : <ChevronRight className="h-4 w-4" />}
              </div>
              <span className="text-[15px] font-bold text-slate-800">Labels</span>
            </div>
            <div className="flex items-center gap-2">
               <button 
                onClick={(e) => { e.stopPropagation(); openAdd('label'); }}
                className="text-slate-400 hover:text-slate-600 hover:bg-slate-200 p-1 rounded transition-colors"
              >
                <Plus className="h-5 w-5" />
              </button>
            </div>
          </div>

          {expandedSections.labels && (
            <div className="mt-1 ml-2">
               {labels.map(label => (
                 <div 
                    key={label.id} 
                    className="flex items-center justify-between py-2 px-3 rounded-md hover:bg-slate-50 transition-colors cursor-pointer group relative min-h-[40px]"
                 >
                   <div className="flex items-center gap-3">
                     <Tag className="h-4 w-4 text-slate-400" />
                     <span className="text-[14px] text-slate-700">{label.name}</span>
                   </div>
                   
                   <div className="flex items-center">
                        <span className={`text-xs text-slate-400 font-light ${activeListMenuId === label.id ? 'hidden' : 'group-hover:hidden'}`}>
                            {label.count}
                        </span>

                        <div className={`items-center gap-1 ${activeListMenuId === label.id ? 'flex' : 'hidden group-hover:flex'}`}>
                            <button 
                                onClick={(e) => { e.stopPropagation(); openEdit(label, 'label'); }} 
                                className="text-slate-400 hover:text-slate-700 p-1 rounded hover:bg-slate-200"
                                title="Edit"
                            >
                                <Pencil className="h-4 w-4" />
                            </button>

                            <button 
                                onClick={(e) => { e.stopPropagation(); toggleLabelFavorite(label.id); }}
                                className="text-slate-400 hover:text-slate-700 p-1 rounded hover:bg-slate-200"
                                title={label.isFavorite ? "Remove from favorites" : "Add to favorites"}
                            >
                                {label.isFavorite ? (
                                    <Heart className="h-4 w-4 text-[#de4c4a] fill-[#de4c4a]" />
                                ) : (
                                    <Heart className="h-4 w-4" />
                                )}
                            </button>

                            <div className="relative">
                                <button 
                                    onClick={(e) => { 
                                        e.stopPropagation(); 
                                        setActiveListMenuId(activeListMenuId === label.id ? null : label.id); 
                                    }} 
                                    className={`text-slate-400 hover:text-slate-700 p-1 rounded hover:bg-slate-200 ${activeListMenuId === label.id ? 'bg-slate-200 text-slate-700' : ''}`}
                                >
                                    <MoreHorizontal className="h-4 w-4" />
                                </button>
                                {activeListMenuId === label.id && renderDropdownMenu(label, 'label')}
                            </div>
                        </div>
                   </div>
                 </div>
               ))}
            </div>
          )}
        </div>

      </div>
      {renderEditModal()}
    </div>
  );

  const renderDetailView = () => {
    if (!selectedFilter) {
        setView('main');
        return null;
    }

    return (
      <div className="flex flex-col h-full bg-white font-sans animate-in slide-in-from-right duration-200">
        {/* Header */}
        <div className="h-16 px-4 flex items-center justify-between border-b border-slate-100 shrink-0">
           <div className="flex items-center gap-4">
               <button 
                onClick={() => setView('main')} 
                className="p-2 hover:bg-slate-100 rounded-full text-slate-500 transition-colors"
               >
                  <ArrowLeft className="h-5 w-5" />
               </button>
               <h1 className="text-xl font-bold text-slate-800">{selectedFilter.name}</h1>
           </div>
           
           <div className="flex items-center gap-2">
              <button 
                onClick={() => openEdit(selectedFilter, 'filter')}
                className="p-2 hover:bg-slate-100 rounded text-slate-500 hover:text-slate-700 transition-colors"
                title="Edit filter"
              >
                  <Pencil className="h-5 w-5" />
              </button>
              <button 
                onClick={() => { toggleFilterFavorite(selectedFilter.id); }}
                className="p-2 hover:bg-slate-100 rounded text-slate-500 hover:text-slate-700 transition-colors"
                title={selectedFilter.isFavorite ? "Remove from favorites" : "Add to favorites"}
              >
                  {selectedFilter.isFavorite ? <Heart className="h-5 w-5 text-[#de4c4a] fill-[#de4c4a]" /> : <Heart className="h-5 w-5" />}
              </button>
           </div>
        </div>

        <div className="flex-1 p-8 max-w-3xl mx-auto w-full">
            <div className="bg-slate-50 rounded-xl p-8 border border-slate-200 shadow-sm space-y-8">
                <div>
                    <h3 className="text-xs font-bold text-slate-500 uppercase tracking-wider mb-3">Filter Query</h3>
                    <div className="bg-white p-4 rounded-lg border border-slate-200 font-mono text-sm text-slate-700 leading-relaxed shadow-sm">
                        {selectedFilter.query || (
                            <span className="text-slate-400 italic">No query defined. This filter shows all tasks.</span>
                        )}
                    </div>
                </div>
                
                <div className="grid grid-cols-2 gap-8">
                    <div>
                        <h3 className="text-xs font-bold text-slate-500 uppercase tracking-wider mb-3">Color Code</h3>
                        <div className="flex items-center gap-3 bg-white p-3 rounded-lg border border-slate-200 shadow-sm w-fit pr-6">
                            <Droplet className={`h-5 w-5 ${selectedFilter.color}`} fill="currentColor" />
                            <span className="text-sm font-medium text-slate-700">{getColorName(selectedFilter.color)}</span>
                        </div>
                    </div>

                    <div>
                        <h3 className="text-xs font-bold text-slate-500 uppercase tracking-wider mb-3">ID</h3>
                        <div className="flex items-center gap-2">
                            <span className="text-xs font-mono bg-slate-200 px-2 py-1 rounded text-slate-600">{selectedFilter.id}</span>
                        </div>
                    </div>
                </div>

                <div className="pt-6 border-t border-slate-200">
                    <button 
                        onClick={() => {
                            deleteFilter(selectedFilter.id);
                            setView('main');
                        }}
                        className="flex items-center gap-2 text-sm text-red-600 hover:text-red-700 font-medium px-4 py-2 hover:bg-red-50 rounded-lg transition-colors -ml-4"
                    >
                        <Trash2 className="h-4 w-4" /> Delete Filter
                    </button>
                </div>
            </div>
            
            <div className="mt-8 flex justify-center">
                 <p className="text-xs text-slate-400">
                    Filters allow you to save custom views of your tasks based on criteria like due date, priority, and labels.
                 </p>
            </div>
        </div>
      </div>
    );
  };

  const renderContent = () => {
    switch(view) {
      case 'detail': return renderDetailView();
      default: return renderMainView();
    }
  };

  return renderContent();
};
