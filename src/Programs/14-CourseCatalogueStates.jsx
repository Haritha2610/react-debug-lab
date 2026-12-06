function CourseList({ loading, courses }) {
if (loading) {
<p>Loading courses…</p>;
}
if (!courses) {
return <p>No courses found.</p>;
}
return (
<ul>
{courses.map((c) => (
<li key={c.id}>{c.title}</li>
))}
</ul>
);
}
function App() {
return (
<div>
<h3>While loading</h3>
<CourseList loading={true} />
<h3>No results</h3>
<CourseList loading={false} courses={[]} />
<h3>With results</h3>
<CourseList
loading={false}
courses={[{ id: 1, title: "React JS" }, { id: 2, title: "Node JS" }]}
/>
</div>
);
}
export default App;