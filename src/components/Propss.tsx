import '../style.css';


function Propss(props: { name: string; age: number; city: string }) {
return (
<div className='welcome-container'>
  <h3>Name: {props.name}</h3>
  <p>Age: {props.age}</p>
  <p>City: {props.city}</p>
</div>
);
}

export default Propss;  