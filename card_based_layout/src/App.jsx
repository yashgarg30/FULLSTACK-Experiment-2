import 'bootstrap/dist/css/bootstrap.min.css';

function App() {
  const cards = [
    { title: "HTML", text: "HTML is used to structure web pages." },
    { title: "CSS", text: "CSS is used for styling web pages." },
    { title: "JavaScript", text: "JavaScript adds interactive features." },
    { title: "React", text: "React is used for building SPAs." },
    { title: "Bootstrap", text: "Bootstrap makes UI responsive." },
    { title: "Node.js", text: "Node.js runs JavaScript on server." }
  ];

  return (
    <div className='position-absolute top-50 start-50 translate-middle'>
    <div className="container mt-4">
      <h2 className="text-center mb-4">
        Card Based Layout Using Bootstrap
      </h2>

      <div className="row">
        {cards.map((card, index) => (
          <div className="col-md-4 mb-4" key={index}>
            <div className="card shadow h-100">
              <div className="card-body text-center">
                <h5 className="card-title">{card.title}</h5>
                <p className="card-text">{card.text}</p>
                <button className="btn btn-primary">Learn More</button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
    </div>
  );
}

export default App;
