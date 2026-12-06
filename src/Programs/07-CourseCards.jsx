function CourseCard({name, duration, fee}) {
return (
<div className="card">
<h3>{name}</h3>
<p>{duration} weeks</p>
<p>Fee: ₹{fee}</p>
<p>Fee with 18% GST: ₹{(fee + fee * 1.18).toFixed(2)}</p>
</div>
);
}
function App() {
return (
<div>
<CourseCard name="React JS" duration={8} fee={14999} />
<CourseCard name="Python Full Stack" duration={16} fee={18999} />
</div>
);
}
export default App;
