function ResultCard({ name, marks, pendingFees, isLoggedIn }) {
const passed = marks >= 40;
return (
<div className="card">
{isLoggedIn ? <h3>Welcome back, {name}!</h3>: null}
{pendingFees && <p>You have ₹{pendingFees} pending fees</p>}
<p className={passed ? "pass" : "fail"} style={{ color: passed ? "green" : "red" }}>
Result: {passed ? "Pass" : "Fail"}
</p>
</div>
);
}
function App() {
return (
    <div><ResultCard name="Priya" marks={92} pendingFees={0} isLoggedIn={true} />
<ResultCard name="Rahul" marks={35} pendingFees={2500} isLoggedIn={false} />
</div>
);
}
export default App;