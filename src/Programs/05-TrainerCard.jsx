function Badge({ label }) {
return <span className="badge">{label}</span>;
}
function TrainerCard() {
const trainer = { name: "Anita Rao", experience: 8, skills: ["React", "Node"] };
return (
<div className="card">
<h3>{trainer.name}</h3>{/* trainer =trainer.name */}
<p>Experience: {trainer.experience} years</p>
<p>Skills: {trainer.skills.join(", ")}</p>
{/*{Badge("Mentor")*/}
<Badge label = "Mentor" />
</div>
);
}
function App() {
return <TrainerCard />;
}
export default App;