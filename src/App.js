import React from "react";
import "./App.css";
import Profil from "./component/profil";

class App extends React.Component {
  state = {
    Person: {
      fullName: "Elon Musk",
      bio: "Entrepreneur, engineer, and inventor. CEO of SpaceX and Tesla, known for revolutionizing electric vehicles and space travel.",
      imgSrc: "https://www.presse-citron.net/app/uploads/2025/02/elon-musk.jpg",
      profession: "Entrepreneur & CEO",
    },
    show: false,
  };

  render() {
    return (
      <div>
        <h1>Correction Checkpoint React State</h1>
        <button onClick={() => this.setState({ show: !this.state.show })}>
          Show
        </button>
        {this.state.show && <Profil Person={this.state.Person} />}
      </div>
    );
  }
}

export default App;
