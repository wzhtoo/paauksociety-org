import type { ReactNode } from 'react'
import { Check } from 'lucide-react'
import { DropdownMenu } from './DropdownMenu'

export { dropdownMenuPosition as preferenceMenuPosition } from './DropdownMenu'

type Option<T extends string> = {
  value: T
  label: string
  icon?: ReactNode
  language?: string
  short?: string
}
type Props<T extends string> = {
  id: string
  label: string
  value: T
  options: readonly Option<T>[]
  onChange: (value: T) => void
  children: ReactNode
  className?: string
  triggerClassName?: string
  width?: number
}

export function PreferenceMenu<T extends string>({
  value,
  options,
  onChange,
  children,
  ...props
}: Props<T>) {
  return (
    <DropdownMenu {...props} selectedValue={value} trigger={children}>
      {(close) => (
        <>
          <p className="preference-panel-title">{props.label}</p>
          {options.map((option) => (
            <button
              key={option.value}
              type="button"
              role="menuitemradio"
              tabIndex={-1}
              aria-checked={value === option.value}
              data-value={option.value}
              data-search-label={option.label}
              onClick={() => {
                onChange(option.value)
                close()
              }}
            >
              {option.icon}
              <span lang={option.language} className="preference-option-label">
                {option.label}
              </span>
              {option.short && (
                <span className="preference-option-code" aria-hidden="true">
                  {option.short}
                </span>
              )}
              {value === option.value && <Check size={17} aria-hidden="true" />}
            </button>
          ))}
        </>
      )}
    </DropdownMenu>
  )
}
