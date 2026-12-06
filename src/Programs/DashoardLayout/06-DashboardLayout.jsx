function Header({ title }) {
return <h2>{title}</h2>;
}
function Sidebar({ menu }) {
return (
<ul>
{menu.map((m) => (
<li key={m}>{m}</li>
))}
</ul>
);
}
function Footer() {
return <p>© AchieversIT</p>;{/* Footer component */}
}
function DashboardLayout() {
return (
<div className="layout">
<Header title="Student Dashboard" />
{/* TODO: add notifications here later */}
<Sidebar menu={["Home", "Courses", "Results"]} />
<Footer />
</div>
);
}
export default DashboardLayout;
