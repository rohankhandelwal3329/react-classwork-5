import React, { Component } from 'react';
import './List.css';

class List extends Component {
  render() {
    return (
      <ul className="produce-list">
        {this.props.items.map(item => (
          <li key={item.name} className="produce-item">
            <span className="produce-name">{item.name}</span>
            <span className={`produce-badge type-${item.type.toLowerCase()}`}>
              {item.type}
            </span>
          </li>
        ))}
      </ul>
    );
  }
}

export default List;
