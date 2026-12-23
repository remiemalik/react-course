
export default function CoreConcept(props, title, description, image){
  return (
  <li>
      <img src={props.image} alt={props.title} />
      <h3>{title}</h3>
      <p>{description}</p>
  </li>
  
)
}