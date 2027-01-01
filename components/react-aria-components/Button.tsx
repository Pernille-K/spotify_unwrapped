import { Button as RACButton, type ButtonProps } from 'react-aria-components'

interface SimpleButtonProps extends Omit<ButtonProps, 'children' | 'className'> {
  children: React.ReactNode
  className?: string
}

export function Button({ children, className = '', ...props }: SimpleButtonProps) {
  return (
    <RACButton
      {...props}
      className={`relative inline-flex items-center justify-center h-9 px-4 rounded-lg bg-blue-600 text-white text-sm font-medium transition hover:bg-blue-700 data-[pressed]:bg-blue-800 data-[disabled]:opacity-50 data-[pending]:text-transparent ${className}`}
    >
      {({ isPending }) => (
        <>
          {children}
          {isPending && (
            <span
              aria-hidden
              className="absolute inset-0 flex items-center justify-center text-white"
            >
              <svg
                className="w-4 h-4 animate-spin"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
              >
                <circle cx="12" cy="12" r="10" strokeWidth="4" className="opacity-25" />
                <circle
                  cx="12"
                  cy="12"
                  r="10"
                  strokeWidth="4"
                  strokeLinecap="round"
                  pathLength="100"
                  strokeDasharray="60 140"
                />
              </svg>
            </span>
          )}
        </>
      )}
    </RACButton>
  )
}
