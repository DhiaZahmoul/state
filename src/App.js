import React, { Component } from "react";

class App extends Component {
  constructor(props) {
    super(props);
    this.state = {
      Person: {
        fullName: "Zahmoul Dhia",
        bio: "A passionate developer.",
        imgSrc: "https://via.placeholder.com/150",
        profession: "Software Engineer",
      },
      shows: false,
      timeInterval: 0,
    };
    this.intervalId = null;
  }

  componentDidMount() {
    this.intervalId = setInterval(() => {
      this.setState((prevState) => ({
        timeInterval: prevState.timeInterval + 1,
      }));
    }, 1000);
  }

  componentWillUnmount() {
    clearInterval(this.intervalId);
  }

  toggleShow = () => {
    this.setState((prevState) => ({
      shows: !prevState.shows,
      timeInterval: 0, // Reset timer when toggling
    }));
  };

  render() {
    const { Person, shows, timeInterval } = this.state;
    return (
      <div style={{ textAlign: "center", marginTop: "40px" }}>
        <button onClick={this.toggleShow}>
          {shows ? "Hide Profile" : "Show Profile"}
        </button>
        <div style={{ marginTop: "20px" }}>
          <p>Time since mount: {timeInterval} seconds</p>
          {shows && (
            <div>
              <img
                src={Person.imgSrc}
                alt={Person.fullName}
                style={{ borderRadius: "50%", width: "150px" }}
              />
              <h2>{Person.fullName}</h2>
              <p>{Person.bio}</p>
              <h4>{Person.profession}</h4>
            </div>
          )}
        </div>
      </div>
    );
  }
}

export default App;