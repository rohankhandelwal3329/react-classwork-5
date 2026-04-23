import React, { Component } from 'react';
import './Counter.css';

class Counter extends Component {
  constructor(props) {
    super(props);
    this.state = {
      count: 5
    };
  }

  incrementCount = () => {
    this.setState({
      count: this.state.count + 1
    });
  }

  render() {
    return (
      <div className="counter-container">
        <div className="counter-display">
          <span className="counter-label">Current Count</span>
          <h2 className="counter-value">{this.state.count}</h2>
        </div>
        <button className="counter-button" onClick={this.incrementCount}>
          Increment
        </button>
      </div>
    );
  }
}

export default Counter;
