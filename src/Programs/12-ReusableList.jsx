// function List({ items, keyField, labelField }) {
// return (
// <ul>
// {items.map((item) => (
// <li>
// <span key={item[keyField]}>{item[labelField]}</span>
// </li>
// ))}
// </ul>
// );
// }
// // const students = [
// // { id: 1, name: "Priya" },
// // { id: 2, name: "Rahul" },
// // { id: 3, name: "Anita" },
// // { id: 4, name: "Rahul" },
// // ];
// // const courses = [
// // { code: "RJS", title: "React JS" },
// // { code: "NJS", title: "Node JS" },
// // { code: "MDB", title: "MongoDB" },
// // ];
// function ReusableList() {
// return (
// <div>
// <h3>Students</h3>
// <List items={students} keyField="name" labelField="name" />
// <h3>Courses</h3>
// <List items={courses} keyField="code" labelField="title" />
// <h3>Batches</h3>
// <List keyField="id" labelField="name" />
// </div>
// );
// }
// export default ReusableList;

const students = [
  { id: 1, name: "Priya" },
  { id: 2, name: "Rahul" },
  { id: 3, name: "Anita" },
  { id: 4, name: "Rahul" },
];

const courses = [
  { code: "RJS", title: "React JS" },
  { code: "NJS", title: "Node JS" },
  { code: "MDB", title: "MongoDB" },
];

const batches = [];

function List({ items, renderItem, getKey }) {
  return (
    <ul>
      {items.map((item) => (
        <li key={getKey(item)}>
          {renderItem(item)}
        </li>
      ))}
    </ul>
  );
}

function App() {
  return (
    <div>
      <h3>Students</h3>
      <List
        items={students}
        getKey={(student) => student.id}
        renderItem={(student) => student.name}
      />

      <h3>Courses</h3>
      <List
        items={courses}
        getKey={(course) => course.code}
        renderItem={(course) => course.title}
      />

      <h3>Batches</h3>
      <List
        items={batches}
        getKey={(batch) => batch.id}
        renderItem={(batch) => batch.name}
      />
    </div>
  );
}

export default App;
