import { cva } from 'class-variance-authority'

export const buttonVariants = cva(
  'inline-flex items-center justify-center rounded-md text-sm font-medium ring-offset-background transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50',
  {
    variants: {
      variant: {
        default: 'bg-transparent border-0',
        submit:
          'bg-primary text-primary-foreground hover:bg-primary/90 font-sans',
        primary: 'bg-gray-100 text-black hover:bg-gray-200',
        link: 'underline-offset-4 hover:underline',
        outline: 'border border-primary hover:bg-gray-50',
      },
      size: {
        default: 'h-auto w-auto',
        sm: 'h-9 rounded-md px-3',
        md: 'h-10 px-4 py-2',
        lg: 'h-11 rounded-md px-8',
        icon: 'h-auto w-auto rounded-full',
      },
    },
    defaultVariants: {
      variant: 'default',
      size: 'default',
    },
  }
)
