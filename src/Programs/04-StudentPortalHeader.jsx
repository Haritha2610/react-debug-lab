function Header() {
return <h1>AchieversIT Student Portal</h1>;
}
function CourseList() {
    return(
    <ul>
        <li>React JS</li>
        <li>Node JS</li>
        <li>MongoDB</li>
        </ul>
        );
    }
    function App() {
        return (
        <div>
            <Header />
            <CourseList />
            </div>
            );
        }
export default App;