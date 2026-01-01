import React from "react";
import "./css/form.css";

class SearchComponent extends React.Component {
  constructor(props) {
    super(props);
    this.inputSearch = React.createRef();
    this.inputOrderBy = React.createRef();
    this.inputOrderIn = React.createRef();

    this.handleOrderBy = this.handleOrderBy.bind(this);
    this.handleSearch = this.handleSearch.bind(this);
  }

  handleOrderBy(e) {
    let searchQuery = [];
    searchQuery.push(
      this.inputOrderBy.current ? this.inputOrderBy.current.value : "name"
    );
    searchQuery.push(
      this.inputOrderIn.current ? this.inputOrderIn.current.value : "asc"
    );
    this.props.onOrderBY(searchQuery);
  }

  handleSearch(e) {
    this.props.onSearch(
      this.inputSearch.current ? this.inputSearch.current.value : ""
    );
  }

  render() {
    return (
      <form className="form form-search">
        <label>
          Search:
          <input
            type="text"
            placeholder="Enter name to search"
            ref={this.inputSearch}
            onChange={this.handleSearch}
            className="nm-Input"
          />
        </label>
        <label>
          OrderBy:
          <select
            multiple={false}
            defaultValue={this.props.orderBy}
            ref={this.inputOrderBy}
            onChange={this.handleOrderBy}
            className="vsm-Input"
          >
            <option value="name">Name</option>
            <option value="exprience">Experience</option>
            <option value="role">Role</option>
          </select>
        </label>
        <label>
          OrderIn:
          <select
            multiple={false}
            defaultValue={this.props.orderIn}
            ref={this.inputOrderIn}
            onChange={this.handleOrderBy}
            className="msm-Input"
          >
            <option value="asc">ASC</option>
            <option value="dsc">DSC</option>
          </select>
        </label>
      </form>
    );
  }
}

export default SearchComponent;
