const students = [
{ id: 101, name: "Priya", marks: 92 },
{ id: 102, name: "Rahul", marks: 58 },
{ id: 103, name: "Anita", marks: 75 },
];
function RankList() {
const ranked = [...students].sort((a, b) => b.marks - a.marks);
return (
<ol>
{ranked.map((s) => (
    <li key = {s.id}>{s.name} - {s.marks}</li>
))}
</ol>
);
}
function RollOrder() {
return (
<ul>
{students.map((s) => {
<li key={s.id}>{s.id} {s.name}</li>;
})}
</ul>
);
}
function ClassResults() {
return (
<div>
<h3>Rank list</h3>
<RankList />
<h3>Roll order</h3>
<RollOrder />
</div>
);
}
export default ClassResults;