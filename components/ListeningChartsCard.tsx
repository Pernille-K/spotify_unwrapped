import { ListeningClockChart } from '@/components/charts/ListeningClockChart'
import { ListeningBarChart } from '@/components/charts/ListeningBarChart'

import { Tabs, TabList, Tab, TabPanels, TabPanel } from './react-aria-components/Tabs'

type HourData = {
  hour: number
  play_count: number
  minutes: number
}

export function ListeningChartsCard({ data }: { data: HourData[] }) {
  return (
    <div className="card p-4 max-w-xl">
      <h2 className="card-title">Typical Listening Hours</h2>
      <Tabs>
        <TabList aria-label="Listening Charts Tabs">
          <Tab id="clock">Clock</Tab>
          <Tab id="bar">Bar</Tab>
        </TabList>

        <TabPanels>
          <TabPanel id="clock">
            <ListeningClockChart data={data} />
          </TabPanel>
          <TabPanel id="bar">
            <ListeningBarChart data={data} />
          </TabPanel>
        </TabPanels>
      </Tabs>
    </div>
  )
}
