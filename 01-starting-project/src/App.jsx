import componentsImg from './assets/components.png'

function Header() {
  return (<header>
    <img src="src/assets/react-core-concepts.png" alt="Stylized atom" />
    <h1>React Essentials</h1>
    <p>
      Fundamental React concepts you will need for almost any app you are
      going to build!
    </p>
  </header>)
}

function CoreConcept(props){
  return (
  <li>
      <img src={componentsImg} alt={props.title} />
      <h3>{props.title}</h3>
      <p>{props.description}</p>
  </li>
  
)
}

function App() {
  return (
    <div>
     <Header />
      <main>
        <section id="core-concepts">
        <h2>Time to get started! </h2>
        <ul>
          <CoreConcept title="Components" description="The core UI building block" img={componentsImg}/>
          <CoreConcept title="Divs" description="Custom html" img={componentsImg}/>
          <CoreConcept title="JS" description="Use javascript function returns" img={componentsImg}/>
          <CoreConcept title="HTML" description="Basic HTML usage" img={componentsImg}/>
          
        </ul>
        </section>
      </main>
    </div >
  );
}

export default App;
