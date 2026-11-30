import "../analyticspage.css"

import { CartesianGrid, Legend, Line, LineChart, XAxis, YAxis } from 'recharts';

const data = [
  {
    name: 'Mon.',
    uv: 400,
    pv: 2400,
    amt: 2400,
  },
  {
    name: 'Tues.',
    uv: 300,
    pv: 4567,
    amt: 2400,
  },
  {
    name: 'Weds.',
    uv: 320,
    pv: 1398,
    amt: 2400,
  },
  {
    name: 'Thurs.',
    uv: 200,
    pv: 9800,
    amt: 2400,
  },
  {
    name: 'Fri.',
    uv: 278,
    pv: 3908,
    amt: 2400,
  },
  {
    name: 'Sat.',
    uv: 189,
    pv: 4800,
    amt: 2400,
  },
  {
    name: 'Sun.',
    uv: 189,
    pv: 4800,
    amt: 2400,
  },
];
export default function CommissionsPage(){
    return <div className="AnalyticsPanel">
            <div className="UpperAnalyticsPanel">
                
                <div className="AnalyticsGraphPanel">
                Graph of Daily Traffic
                   
                    
                    <div className="AnalyticsGraph">
                        <LineChart className="graph" responsive data={data}>
                        <CartesianGrid />
                        <Line dataKey="uv" />
                        <XAxis dataKey="name" />
                        <YAxis dataKey={"amt"} label={{ value: 'Views', position: 'insideLeft', angle: -90 }}/>
                        </LineChart>  
                    </div>
                </div>
                <div className="AnalysticsCustomerVisibility">
                    Customer Visibility
                    <div className="AnalyticsCustomerLog">
                        <div className="LogEntry">Customer ID: 1234; Last Login; 13:50PST</div>
                    </div>
                </div>
            </div>
            <div className="LowerAnalyticsPanel">
                <div className="Earnings">
                    <div className="AnalyticsEntry">Daily Income: $00.00</div>
                    <div className="AnalyticsEntry">Monthly Income: $00.00</div>
                </div>
            </div>
            
        </div>;
}