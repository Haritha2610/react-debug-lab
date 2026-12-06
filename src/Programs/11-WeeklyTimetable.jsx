import { Fragment } from "react";
const timetable = {
Mon: "React JS",
Tue: "Node JS",
Wed: "MongoDB",
Thu: "Express",
Fri: "Project",
};
function Timetable() {
const total = Object.keys(timetable).length;
return (
<div>
<p>{total} classes this week</p>
<dl>
{Object.entries(timetable).map(([day, subject]) => (
<Fragment key={day}>
<dt>{day}</dt>
<dd>{subject}</dd>
</Fragment>    
))}
</dl>
</div>
);
}
function App() {
return <Timetable />;
}
export default App;