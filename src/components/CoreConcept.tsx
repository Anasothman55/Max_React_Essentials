interface props {
  image: string,
  title: string,
  description: string
}

function CoreConcept(p: props) {
  return (
    <li>
      <img src={p.image} alt={p.title}/>
      <h3>{p.title}</h3>
      <p>{p.description}</p>
    </li>
  )
}


export default CoreConcept