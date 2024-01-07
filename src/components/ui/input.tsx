import * as React from 'react'
import { cn } from '@/lib/utils'
import { InputHTMLAttributes, ReactNode } from 'react'

export interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
  label?: string
  containerClassName?: string
  endAdornment?: ReactNode
}

const Input = React.forwardRef<HTMLInputElement, InputProps>(
  (
    { className, containerClassName, type, label, endAdornment, ...props },
    ref
  ) => {
    return (
      <div
        className={cn(
          'relative h-[40px] w-full',
          label !== undefined && 'mt-[5px]',
          containerClassName
        )}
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
            'absolute left-0 border border-black rounded-md w-full pl-2',
            label === undefined ? 'h-[40px] top-0' : 'h-[45px] top-[-5px]'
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

        {endAdornment !== undefined && (
          <div
            className={
              'absolute top-1/2 right-4 z-20 translate-y-[-50%] flex items-center justify-center'
            }
          >
            {endAdornment}
          </div>
        )}
      </div>
    )
  }
)
Input.displayName = 'Input'

export { Input }
