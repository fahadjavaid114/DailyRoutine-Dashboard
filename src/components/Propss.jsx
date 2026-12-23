import '../style.css';
import React from 'react';

function Propss(props) {
return (
<div class='welcome-container'>
  <h3>Name: {props.name}</h3>
  <p>Age: {props.age}</p>
  <p>City: {props.city}</p>
</div>
);
}

export default Propss;  