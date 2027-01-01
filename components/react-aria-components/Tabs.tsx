'use client'

import {
  Tabs as RACTabs,
  TabList as RACTabList,
  Tab as RACTab,
  TabPanels as RACTabPanels,
  TabPanel as RACTabPanel,
  type TabsProps,
  type TabListProps,
  type TabProps,
  type TabPanelsProps,
  type TabPanelProps,
} from 'react-aria-components'

export function Tabs({
  className = '',
  ...props
}: Omit<TabsProps, 'className'> & { className?: string }) {
  return <RACTabs {...props} className={`flex flex-col gap-4 ${className}`} />
}

export function TabList<T extends object>({
  className = '',
  ...props
}: Omit<TabListProps<T>, 'className'> & { className?: string }) {
  return (
    <RACTabList
      {...props}
      className={`flex w-fit gap-1 rounded-lg bg-secondary p-1 ${className}`}
    />
  )
}

export function Tab({
  className = '',
  ...props
}: Omit<TabProps, 'className'> & { className?: string }) {
  return (
    <RACTab
      {...props}
      className={`cursor-pointer rounded-md px-3 py-1.5 text-sm font-medium text-muted transition hover:text-foreground focus-visible:outline-none data-[selected]:bg-primary data-[selected]:text-white ${className}`}
    />
  )
}

export function TabPanels<T extends object>({
  className = '',
  ...props
}: Omit<TabPanelsProps<T>, 'className'> & { className?: string }) {
  return <RACTabPanels {...props} className={className} />
}

export function TabPanel({
  className = '',
  ...props
}: Omit<TabPanelProps, 'className'> & { className?: string }) {
  return <RACTabPanel {...props} className={`pt-2 ${className}`} />
}
