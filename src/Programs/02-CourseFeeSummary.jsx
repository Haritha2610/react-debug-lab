function App() {
const course = "React JS";
const fee = 14999;
const discount = 10;
const finalFee = fee - (fee * discount) / 100;
const isWeekend = true;
return (
//<div style="padding: 10px; color: navy">
    <div style={{ padding: "10px", color: "navy" }}>
<h2>{course} Course</h2>
<p>Fee: ₹{fee}</p>
<p>Final fee after {discount}% off: ₹{finalFee}</p>
{/* <p>Batch type: {if (isWeekend) { "Weekend" } else { "Weekday" }}</p> */}
<p>Batch type:{isWeekend? "Weekend" : "Weekday"} </p>
</div>
);
}
export default App;