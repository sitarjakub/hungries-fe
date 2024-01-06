import { Input, InputProps } from '@/components/ui/input.tsx'
import { Button } from '@/components/ui/button/button.tsx'
import { forwardRef, useState } from 'react'
import { Eye, EyeOff } from 'lucide-react'
import { cn } from '@/lib/utils.ts'

export interface PasswordFieldProps extends InputProps {
  strongPassword?: boolean
}

const PasswordField = forwardRef<HTMLInputElement, PasswordFieldProps>(
  ({ strongPassword, ...props }, ref) => {
    const [showPassword, setShowPassword] = useState(false)

    return (
      <div className={'w-full flex flex-col gap-2'}>
        <Input
          ref={ref}
          type={showPassword ? 'text' : 'password'}
          {...props}
          endAdornment={
            <Button
              type={'button'}
              size={'icon'}
              onClick={() => setShowPassword((prev) => !prev)}
            >
              {showPassword ? (
                <Eye size={'1.3rem'} />
              ) : (
                <EyeOff size={'1.3rem'} />
              )}
            </Button>
          }
        />
        {strongPassword !== undefined && (
          <span
            className={cn(
              'h-1 rounded transition-all duration-300',
              strongPassword ? 'bg-green-300 w-full' : 'bg-red-300 w-1/2'
            )}
          />
        )}
      </div>
    )
  }
)
PasswordField.displayName = 'PasswordField'

export { PasswordField }
