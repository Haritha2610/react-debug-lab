function StatusBadge({ status }) {
if (status === "paid") {
return <span className="badge green">Paid</span>;
}
const label = status === "overdue" ? "Overdue" : "Pending";
return (
<span className={"badge " + status === "overdue" ? "red" : "orange"}>
{label}
</span>
);
}
function App() {
return (
<div>
<p>Priya <StatusBadge status="paid" /></p>
<p>Rahul <StatusBadge status="pending" /></p>
<p>Anita <StatusBadge status="overdue" /></p>
</div>
);
}
export default App;
