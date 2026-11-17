import React, { useState, useRef, useEffect, useMemo } from 'react'
import { Link } from 'react-router-dom'
import { Check, ChevronsUpDown, Search, UserPlus, X, User } from 'lucide-react'
import { useActiveSenior } from '../../contexts/ActiveSeniorContext'
import { cn } from '../../lib/utils'
import { Spinner } from '../ui'

export interface SeniorSelectorProps {
  isCollapsed: boolean
  onItemClick?: () => void
}

export const SeniorSelector: React.FC<SeniorSelectorProps> = ({ isCollapsed, onItemClick }) => {
  const { seniorId, setActiveSeniorId, activeSenior, isLoadingSeniors, seniors } = useActiveSenior()
  const [isOpen, setIsOpen] = useState(false)
  const [searchQuery, setSearchQuery] = useState('')
  const containerRef = useRef<HTMLDivElement>(null)
  const searchInputRef = useRef<HTMLInputElement>(null)

  const getInitials = (firstName?: string, lastName?: string) => {
    const first = firstName?.trim() || ''
    const last = lastName?.trim() || ''
    if (first && last) {
      return `${first.charAt(0)}${last.charAt(0)}`.toUpperCase()
    }
    if (first) {
      return first.slice(0, 2).toUpperCase()
    }
    return ''
  }

  const filteredSeniors = useMemo(() => {
    if (!searchQuery.trim()) return seniors
    const query = searchQuery.toLowerCase().trim()
    return seniors.filter((s) => {
      const fullName = `${s.senior.firstName} ${s.senior.lastName}`.toLowerCase()
      return fullName.includes(query)
    })
  }, [seniors, searchQuery])

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(event.target as Node)) {
        setIsOpen(false)
      }
    }
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setIsOpen(false)
      }
    }

    if (isOpen) {
      document.addEventListener('mousedown', handleClickOutside)
      document.addEventListener('keydown', handleKeyDown)
    }

    return () => {
      document.removeEventListener('mousedown', handleClickOutside)
      document.removeEventListener('keydown', handleKeyDown)
    }
  }, [isOpen])

  const handleToggleOpen = () => {
    setIsOpen((prev) => {
      if (!prev) {
        setSearchQuery('')
      }
      return !prev
    })
  }

  useEffect(() => {
    if (isOpen) {
      const timer = setTimeout(() => {
        searchInputRef.current?.focus()
      }, 50)
      return () => clearTimeout(timer)
    }
  }, [isOpen])

  if (isLoadingSeniors) {
    return (
      <div className={cn('p-3 border-b border-black/10', isCollapsed && 'flex justify-center px-0')}>
        {isCollapsed ? (
          <div className="w-10 h-10 rounded-xl bg-black/5 flex items-center justify-center text-primary">
            <Spinner />
          </div>
        ) : (
          <div className="flex items-center gap-3 p-2 rounded-xl bg-black/5 animate-pulse">
            <div className="w-9 h-9 rounded-full bg-black/10" />
            <div className="flex-1 space-y-1.5">
              <div className="h-3.5 bg-black/10 rounded-sm w-3/4" />
              <div className="h-2.5 bg-black/10 rounded-sm w-1/2" />
            </div>
          </div>
        )}
      </div>
    )
  }

  return (
    <div ref={containerRef} className="relative border-b border-black/10">
      {isCollapsed ? (
        <div className="py-3 flex justify-center">
          <button
            type="button"
            onClick={handleToggleOpen}
            aria-expanded={isOpen}
            aria-haspopup="listbox"
            title={
              activeSenior
                ? `Podopieczny: ${activeSenior.senior.firstName} ${activeSenior.senior.lastName} (Kliknij, aby zmienić)`
                : 'Wybierz podopiecznego'
            }
            className={cn(
              'relative w-11 h-11 rounded-xl flex items-center justify-center transition-all cursor-pointer shadow-2xs',
              activeSenior
                ? 'bg-primary/10 hover:bg-primary/20 text-primary border border-primary/25 hover:scale-105'
                : 'bg-black/5 hover:bg-black/10 text-on-surface/70 border border-black/10'
            )}
          >
            {activeSenior ? (
              <span className="text-label-medium font-bold">
                {getInitials(activeSenior.senior.firstName, activeSenior.senior.lastName)}
              </span>
            ) : (
              <User className="w-5 h-5" />
            )}
          </button>
        </div>
      ) : (
        <div className="p-3">
          <div className="flex items-center justify-between mb-1.5 px-0.5">
            <span className="text-[11px] font-bold uppercase tracking-wider text-input-helper">
              Podopieczny
            </span>
          </div>

          <button
            type="button"
            onClick={handleToggleOpen}
            aria-expanded={isOpen}
            aria-haspopup="listbox"
            className={cn(
              'w-full flex items-center gap-3 p-2 rounded-xl border transition-all text-left cursor-pointer group shadow-2xs',
              isOpen
                ? 'bg-background border-primary ring-2 ring-primary/20'
                : 'bg-background/60 hover:bg-background border-black/10 hover:border-primary/40'
            )}
          >
            <div className="w-9 h-9 rounded-full bg-primary/10 text-primary font-bold flex items-center justify-center shrink-0 border border-primary/20 text-label-medium select-none group-hover:bg-primary group-hover:text-on-primary transition-colors">
              {activeSenior ? (
                getInitials(activeSenior.senior.firstName, activeSenior.senior.lastName)
              ) : (
                <User className="w-4 h-4" />
              )}
            </div>

            <div className="flex-1 min-w-0">
              <div className="text-title-small font-bold text-on-surface truncate group-hover:text-primary transition-colors">
                {activeSenior
                  ? `${activeSenior.senior.firstName} ${activeSenior.senior.lastName}`
                  : 'Wybierz podopiecznego'}
              </div>
              <div className="text-[12px] text-input-helper truncate">
                {activeSenior ? 'Kliknij, aby zmienić' : 'Brak wybranego seniora'}
              </div>
            </div>

            <ChevronsUpDown
              className={cn(
                'w-4 h-4 text-on-surface/50 group-hover:text-on-surface shrink-0 transition-transform duration-200',
                isOpen && 'rotate-180 text-primary'
              )}
            />
          </button>
        </div>
      )}

      {isOpen && (
        <div
          className={cn(
            'z-50 bg-surface rounded-xl border border-black/10 shadow-xl p-2 select-none',
            isCollapsed
              ? 'absolute left-full ml-3 top-2 w-72'
              : 'absolute left-3 right-3 top-full mt-1.5'
          )}
        >
          <div className="px-2 py-1 text-[11px] font-bold uppercase tracking-wider text-input-helper">
            Wybierz podopiecznego
          </div>

          <div className="relative my-1.5">
            <Search className="absolute left-2.5 top-1/2 -translate-y-1/2 w-4 h-4 text-input-placeholder" />
            <input
              ref={searchInputRef}
              type="text"
              aria-label="Szukaj podopiecznego"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Szukaj podopiecznego..."
              className="w-full pl-8 pr-7 py-1.5 text-body-small bg-background rounded-lg border border-input-border-subtle focus:border-primary focus:outline-hidden focus:ring-1 focus:ring-primary text-on-surface placeholder:text-input-placeholder transition-colors"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => setSearchQuery('')}
                className="absolute right-2.5 top-1/2 -translate-y-1/2 text-input-helper hover:text-on-surface p-0.5 cursor-pointer"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            )}
          </div>

          <div className="max-h-56 overflow-y-auto space-y-1 py-1" role="listbox">
            {filteredSeniors.map((item) => {
              const isSelected = item.senior.userId === seniorId
              return (
                <button
                  key={item.senior.userId}
                  type="button"
                  role="option"
                  aria-selected={isSelected}
                  onClick={() => {
                    setActiveSeniorId(item.senior.userId)
                    setIsOpen(false)
                    onItemClick?.()
                  }}
                  className={cn(
                    'w-full flex items-center gap-2.5 px-2.5 py-2 rounded-lg text-left text-body-small transition-colors cursor-pointer',
                    isSelected
                      ? 'bg-primary/10 text-primary font-bold'
                      : 'text-on-surface hover:bg-black/5'
                  )}
                >
                  <div
                    className={cn(
                      'w-7 h-7 rounded-full text-[12px] font-bold flex items-center justify-center shrink-0 transition-colors',
                      isSelected
                        ? 'bg-primary text-on-primary'
                        : 'bg-primary/10 text-primary'
                    )}
                  >
                    {getInitials(item.senior.firstName, item.senior.lastName)}
                  </div>
                  <span className="flex-1 truncate">
                    {item.senior.firstName} {item.senior.lastName}
                  </span>
                  {isSelected && <Check className="w-4 h-4 text-primary shrink-0" />}
                </button>
              )
            })}

            {filteredSeniors.length === 0 && seniors.length > 0 && (
              <div className="py-4 text-center text-body-small text-input-helper">
                Nie znaleziono podopiecznego
              </div>
            )}

            {seniors.length === 0 && (
              <div className="py-4 text-center text-body-small text-input-helper">
                Brak przypisanych podopiecznych
              </div>
            )}
          </div>

          <div className="border-t border-black/10 mt-1.5 pt-1.5">
            <Link
              to="/invitations"
              onClick={() => {
                setIsOpen(false)
                onItemClick?.()
              }}
              className="flex items-center gap-2 w-full px-2.5 py-2 text-label-small text-primary hover:bg-primary/5 rounded-lg transition-colors font-semibold cursor-pointer"
            >
              <UserPlus className="w-4 h-4" />
              <span>Zarządzaj podopiecznymi</span>
            </Link>
          </div>
        </div>
      )}
    </div>
  )
}
