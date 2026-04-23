import React, { Component } from 'react';
import { DropdownButton, Dropdown } from 'react-bootstrap';
import List from './List';
import './FilteredList.css';

// To match the tutorial's usage of MenuItem
const MenuItem = Dropdown.Item;

class FilteredList extends Component {
  constructor(props) {
    super(props);
    this.state = {
      search: "",
      type: "All"
    };
  }

  onSearch = (event) => {
    this.setState({ search: event.target.value.trim().toLowerCase() });
  }

  onFilter = (eventKey) => {
    this.setState({ type: eventKey });
  }

  filterItem = (item) => {
    const matchesSearch = item.name.toLowerCase().search(this.state.search) !== -1;
    const matchesType = this.state.type === "All" || item.type === this.state.type;
    return matchesSearch && matchesType;
  }

  render() {
    return (
      <div className="filtered-list-container">
        <div className="filter-controls">
          <DropdownButton 
            id="type-dropdown" 
            title={`Filter: ${this.state.type}`} 
            onSelect={this.onFilter}
            variant="info"
            className="custom-dropdown"
          >
            <MenuItem eventKey="All">All</MenuItem>
            <MenuItem eventKey="Fruit">Fruit</MenuItem>
            <MenuItem eventKey="Vegetable">Vegetables</MenuItem>
          </DropdownButton>

          <input 
            type="text" 
            placeholder="Search produce..." 
            onChange={this.onSearch} 
            className="search-input"
          />
        </div>
        
        <List items={this.props.items.filter(this.filterItem)} />
      </div>
    );
  }
}

export default FilteredList;
