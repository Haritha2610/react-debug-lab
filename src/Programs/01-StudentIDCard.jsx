// function App() {
// const student = { name: "Priya Sharma", course: "React JS", batch: "RJS-Nov" };
// return (
// <h2 class="title">AchieversIT ID Card</h2>
// <div className="card">
// <p>Name: {student.name}</p>
// <hr>
// <p>Course: {student.course}</p>
// <p>Batch: {student.batch}</p>
// </div>
// );
// }
// export default App;
function App() {
const student = {
     name: "Priya Sharma", course: "React JS", batch: "RJS-Nov" 
    };
    return (
        <>
    <h2 className ="title">AchieversIT ID Card</h2>
    <div className="card">
        <p>Name: {student.name}</p>
        <hr />
        <p>Course: {student.course}</p>
        <p>Batch: {student.batch}</p>
        </div>
    </>
    );
}
export default App;