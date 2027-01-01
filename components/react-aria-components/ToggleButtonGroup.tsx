import { composeRenderProps, ToggleButtonGroup as RACToggleButtonGroup, type ToggleButtonGroupProps } from 'react-aria-components'

export function ToggleButtonGroup({ className, ...props }: ToggleButtonGroupProps) {
  return (
    <RACToggleButtonGroup {...props} className={composeRenderProps(className, (cls) => `flex gap-1 data-[orientation=vertical]:flex-col ${cls}`)} />
  )
}
