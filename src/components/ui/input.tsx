import * as React from 'react'
import { cn } from '@/lib/utils'

export interface InputProps
  extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string
  containerClassName?: string
}

const Input = React.forwardRef<HTMLInputElement, InputProps>(
  ({ className, containerClassName, type, label, ...props }, ref) => {
    return (
      <div
        className={cn('relative mt-[5px] h-[40px] w-full', containerClassName)}
      >
        {label !== undefined && (
          <label
            className={
              'absolute top-0 left-0 z-20 text-[12px] translate-x-[14px] translate-y-[-9px] transition-transform text-gray-500'
            }
          >
            {label}
          </label>
        )}
        <input
          type={type}
          className={cn(
            'relative z-10 flex w-full h-full px-3 text-sm bg-transparent ring-offset-background rounded-md focus-visible:outline-none focus-visible:ring-0 disabled:cursor-not-allowed disabled:opacity-50',
            className
          )}
          ref={ref}
          {...props}
        />
        <fieldset
          className={cn(
            'absolute top-[-5px] left-0 border border-black rounded-md w-full h-[45px] pl-2'
          )}
        >
          {label !== undefined && (
            <legend className="block h-[11px]">
              <span className="px-[5px] text-[12px] inline-block opacity-0">
                {label}
              </span>
            </legend>
          )}
        </fieldset>
      </div>
    )
  }
)
Input.displayName = 'Input'

export { Input }
