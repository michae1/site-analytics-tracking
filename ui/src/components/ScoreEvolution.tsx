//@ts-expect-error
import faker from 'faker';
import { Area, AreaChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts';

export const options = {
  responsive: true,
  plugins: {
    legend: {
      position: 'top' as const,
    },
    title: {
      display: true,
      text: 'Chart.js Line Chart',
    },
  },
};

const data = [...Array(15).keys()].map((x: number) => ({name: 'Page A', uv: faker.datatype.number({ min: 0, max: 1000 })}))

console.log(data)
export function ScoreEvolution() {
  return <ResponsiveContainer width="100%" height="100%">
        <AreaChart
          data={data}
          margin={{
            top: 5,
            right: 0,
            left: 0,
            bottom: 5,
          }}
        >
          <defs>
            <linearGradient id="colorUv" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor="#dcf29a" stopOpacity={0.3}/>
              <stop offset="75%" stopColor="#dcf29a" stopOpacity={0}/>
            </linearGradient>
          </defs>
          <Area type="monotone" dataKey="uv" stroke="#dcf29a" fillOpacity={1} fill="url(#colorUv)" />
        </AreaChart>
      </ResponsiveContainer>
}
