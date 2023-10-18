//@ts-expect-error
import faker from 'faker';
import { Area, AreaChart, CartesianGrid, Label, Pie, PieChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts';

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

const stats = faker.datatype.number({ min: 60, max: 90 })
const stats2 = faker.datatype.number({ min: 60, max: 90 })
const data = [{name: 'Page A', value: stats}]
const data2 = [{name: 'Page B', value: stats2}]
const endAngle = -360 * (stats / 100);
const endAngle2 = -360 * (stats2 / 100);
console.log(data)
export function AttentionScore() {
  return <ResponsiveContainer width="100%" height="100%">
        <PieChart width={730} height={250}>
          <Pie data={data} dataKey="value" nameKey="name" cx="50%" cy="50%"
            startAngle={0}
            endAngle={endAngle}
            cornerRadius={15}
            innerRadius={60} outerRadius={70} fill="#efeff4" >
            <Label width={30} position="center">
              {stats}
            </Label>
          </Pie>
          <Pie data={data2} dataKey="value" nameKey="name" cx="50%" cy="50%"
          startAngle={0}
          endAngle={endAngle2}
          cornerRadius={15}
          innerRadius={80} outerRadius={100} fill="#9be8b9" label />
        </PieChart>
      </ResponsiveContainer>
}
