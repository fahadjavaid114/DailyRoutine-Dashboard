


function RoutineCard(props: { title: string; desc: string; status: string }) {
  return (
    
    <div className="card">
      <h3>{props.title}</h3>
      <p>{props.desc}</p>
      
      <span className={props.status === "Completed" ? "done" : "pending"}>
        {props.status}
      </span>
    </div>
  );
}

export default RoutineCard;