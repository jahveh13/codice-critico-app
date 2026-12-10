import React, { useMemo } from 'react';
import { Bookmark, Search, X } from 'lucide-react';
import { BiblicalPassage, PassageCategory, Testament } from '../data/passages';

export type ArchiveFilterTab = 'todos' | PassageCategory | 'guardados';
export type TestamentFilter = 'todos' | Testament;

interface ArchiveExplorerProps {
  passages: BiblicalPassage[];
  activeTab: ArchiveFilterTab;
  testamentFilter: TestamentFilter;
  searchQuery: string;
  selectedPassageId: string;
  savedIds: string[];
  readIds: string[];
  onChangeTab: (tab: ArchiveFilterTab) => void;
  onChangeTestament: (testament: TestamentFilter) => void;
  onChangeSearch: (query: string) => void;
  onSelectPassage: (id: string) => void;
  onToggleSave: (id: string) => void;
}

export const ArchiveExplorer: React.FC<ArchiveExplorerProps> = ({
  passages,
  activeTab,
  testamentFilter,
  searchQuery,
  selectedPassageId,
  savedIds,
  readIds,
  onChangeTab,
  onChangeTestament,
  onChangeSearch,
  onSelectPassage,
  onToggleSave,
}) => {
  const filteredPassages = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();

    return passages.filter((item) => {
      if (activeTab === 'guardados') {
        if (!savedIds.includes(item.id)) return false;
      } else if (activeTab !== 'todos' && item.category !== activeTab) {
        return false;
      }

      if (testamentFilter !== 'todos' && item.testament !== testamentFilter) {
        return false;
      }

      if (query.length > 0) {
        const haystack = [
          item.title,
          item.book,
          item.reference,
          item.secondaryReference ?? '',
          item.quote,
          item.secondaryQuote ?? '',
          item.criticalSummary,
        ]
          .join(' ')
          .toLowerCase();

        if (!haystack.includes(query)) return false;
      }

      return true;
    });
  }, [passages, activeTab, testamentFilter, searchQuery, savedIds]);

  const tabs: { id: ArchiveFilterTab; label: string }[] = [
    { id: 'todos', label: 'Todos' },
    { id: 'controvertido', label: 'Controvertidos' },
    { id: 'erroneo', label: 'Erróneos' },
    { id: 'contradictorio', label: 'Contradictorios' },
    { id: 'guardados', label: `Guardados (${savedIds.length})` },
  ];

  const hasActiveFilters =
    activeTab !== 'todos' || testamentFilter !== 'todos' || searchQuery.trim().length > 0;

  const handleResetFilters = () => {
    onChangeTab('todos');
    onChangeTestament('todos');
    onChangeSearch('');
  };

  return (
    <section
      id="archivo"
      aria-labelledby="archive-heading"
      className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-14"
    >
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
        <div>
          <p className="text-xs uppercase tracking-widest text-stone-500 dark:text-stone-400 mb-2">
            Índice temático
          </p>
          <h2
            id="archive-heading"
            className="font-serif text-3xl font-semibold text-stone-900 dark:text-stone-100"
          >
            Archivo histórico-crítico
          </h2>
        </div>
        <p className="text-sm text-stone-600 dark:text-stone-400 font-mono tabular-nums">
          {filteredPassages.length} de {passages.length} pasajes
        </p>
      </div>

      {/* Filter Controls Bar */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 pb-8 mb-8 border-b border-stone-200 dark:border-stone-800">
        {/* Category Segmented Tabs */}
        <div
          role="tablist"
          aria-label="Filtrar pasajes por categoría"
          className="flex items-center gap-1 p-1 bg-[#F2F0EC] dark:bg-[#1A1918] border border-stone-200 dark:border-stone-800 rounded-lg overflow-x-auto no-scrollbar sm:flex-wrap"
        >
          {tabs.map((tab) => {
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => onChangeTab(tab.id)}
                className={`min-h-[40px] px-3.5 py-2 text-xs sm:text-sm font-medium rounded-md transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer ${
                  isActive
                    ? 'bg-white dark:bg-[#292724] text-stone-900 dark:text-stone-100 shadow-xs'
                    : 'text-stone-600 dark:text-stone-400 hover:text-stone-900 dark:hover:text-stone-200'
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>

        {/* Testament Select & Search */}
        <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
          <select
            aria-label="Filtrar por testamento"
            value={testamentFilter}
            onChange={(e) => onChangeTestament(e.target.value as TestamentFilter)}
            className="px-3 py-2 text-base sm:text-sm rounded-md border border-stone-300 dark:border-stone-700 bg-white dark:bg-[#1A1918] text-stone-800 dark:text-stone-200 focus:outline-2 focus:outline-[#1E3A8A] min-h-[44px] sm:min-h-[40px]"
          >
            <option value="todos">Ambos testamentos</option>
            <option value="Antiguo Testamento">Antiguo Testamento</option>
            <option value="Nuevo Testamento">Nuevo Testamento</option>
          </select>

          <div className="relative min-w-[240px]">
            <Search
              className="w-4 h-4 text-stone-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none"
              aria-hidden="true"
            />
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => onChangeSearch(e.target.value)}
              placeholder="Buscar libro, cita o tema..."
              aria-label="Buscar pasajes"
              className="w-full pl-9 pr-9 py-2 text-base sm:text-sm rounded-md border border-stone-300 dark:border-stone-700 bg-white dark:bg-[#1A1918] text-stone-900 dark:text-stone-100 placeholder:text-stone-400 dark:placeholder:text-stone-500 focus:outline-2 focus:outline-[#1E3A8A] min-h-[44px] sm:min-h-[40px]"
            />
            {searchQuery.length > 0 && (
              <button
                type="button"
                onClick={() => onChangeSearch('')}
                aria-label="Limpiar búsqueda"
                className="min-w-[36px] min-h-[36px] flex items-center justify-center absolute right-1 top-1/2 -translate-y-1/2 text-stone-400 hover:text-stone-700 dark:hover:text-stone-200 cursor-pointer"
              >
                <X className="w-4 h-4" aria-hidden="true" />
              </button>
            )}
          </div>
        </div>
      </div>

      {/* Results Grid or Empty State */}
      {filteredPassages.length === 0 ? (
        <div className="py-16 text-center border border-stone-200 dark:border-stone-800 rounded-xl sm:rounded-md bg-white dark:bg-[#1A1918] px-6">
          <p className="font-serif text-2xl text-stone-900 dark:text-stone-100 mb-2">
            {activeTab === 'guardados' && savedIds.length === 0
              ? 'Todavía no has guardado pasajes'
              : 'No se encontraron pasajes con esos criterios'}
          </p>
          <p className="text-sm text-stone-600 dark:text-stone-400 max-w-md mx-auto mb-6">
            {activeTab === 'guardados' && savedIds.length === 0
              ? 'Usa el botón «Guardar» en cualquier lectura diaria o ficha del archivo para conservarla aquí.'
              : 'Prueba a limpiar el término de búsqueda o restablecer los filtros de categoría y testamento.'}
          </p>
          {hasActiveFilters && (
            <button
              type="button"
              onClick={handleResetFilters}
              className="min-h-[44px] px-4 py-2 text-sm font-medium rounded-md bg-[#1E3A8A] text-white hover:bg-[#172554] dark:bg-[#2563EB] dark:hover:bg-[#1D4ED8] transition-colors cursor-pointer"
            >
              Ver todo el archivo
            </button>
          )}
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6">
          {filteredPassages.map((item) => {
            const isSelected = item.id === selectedPassageId;
            const isSaved = savedIds.includes(item.id);
            const isRead = readIds.includes(item.id);

            return (
              <article
                key={item.id}
                className={`flex flex-col justify-between p-5 sm:p-6 rounded-xl sm:rounded-md border transition-colors duration-150 ${
                  isSelected
                    ? 'bg-[#F2F0EC] dark:bg-[#22201E] border-[#1E3A8A] dark:border-[#93C5FD]'
                    : 'bg-white dark:bg-[#1A1918] border-stone-200 dark:border-stone-800 hover:border-stone-400 dark:hover:border-stone-600'
                }`}
              >
                <div>
                  {/* Quiet Unboxed Kicker Line (No pill badges) */}
                  <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5 text-xs text-stone-500 dark:text-stone-400 mb-3">
                    <span className="font-mono tabular-nums">{item.folio}</span>
                    <span aria-hidden="true">·</span>
                    <span className="font-medium text-[#1E3A8A] dark:text-[#93C5FD]">
                      {item.categoryLabel}
                    </span>
                    {isRead && (
                      <>
                        <span aria-hidden="true">·</span>
                        <span>Leído</span>
                      </>
                    )}
                  </div>

                  <h3 className="font-serif text-xl font-semibold leading-snug text-stone-900 dark:text-stone-100 mb-2">
                    {item.title}
                  </h3>

                  <p className="font-mono tabular-nums text-xs text-stone-500 dark:text-stone-400 mb-3">
                    {item.reference}
                    {item.secondaryReference ? ` vs. ${item.secondaryReference}` : ''}
                  </p>

                  <p className="text-[15px] sm:text-sm text-stone-600 dark:text-stone-300 leading-relaxed line-clamp-3">
                    {item.criticalSummary}
                  </p>
                </div>

                <div className="mt-5 pt-4 border-t border-stone-200 dark:border-stone-800 flex items-center justify-between gap-3">
                  <button
                    type="button"
                    onClick={() => onSelectPassage(item.id)}
                    className="min-h-[44px] inline-flex items-center text-sm font-medium text-[#1E3A8A] dark:text-[#93C5FD] hover:underline underline-offset-4 cursor-pointer whitespace-nowrap shrink-0"
                  >
                    {isSelected ? 'En lectura actual' : 'Leer ficha completa'}
                  </button>

                  <button
                    type="button"
                    onClick={() => onToggleSave(item.id)}
                    aria-label={
                      isSaved
                        ? `Quitar ${item.reference} de guardados`
                        : `Guardar ${item.reference}`
                    }
                    aria-pressed={isSaved}
                    className={`min-h-[44px] min-w-[44px] inline-flex items-center justify-center rounded-md border transition-colors cursor-pointer ${
                      isSaved
                        ? 'border-[#1E3A8A] bg-[#1E3A8A]/10 text-[#1E3A8A] dark:border-[#93C5FD] dark:bg-[#93C5FD]/15 dark:text-[#93C5FD]'
                        : 'border-stone-200 dark:border-stone-700 text-stone-500 dark:text-stone-400 hover:text-stone-900 dark:hover:text-stone-100'
                    }`}
                  >
                    <Bookmark className="w-4 h-4" aria-hidden="true" />
                  </button>
                </div>
              </article>
            );
          })}
        </div>
      )}
    </section>
  );
};
