import React from "react";
import { createRoot } from "react-dom/client";
import AddUserComponent from "./AddUserComponent.jsx";
import "./css/app.css";
import LikeComponent from "./LikeComponent.jsx";
import ListComponent from "./ListComponent.jsx";
import SearchComponent from "./SearchComponent.jsx";

import lists from "./mock/users.jsx";

class App extends React.Component {
  constructor() {
    super();
    this.state = {
      users: lists,
      formState: false,
      orderBy: "name",
      orderIn: "asc",
      userLookup: lists.slice(),
    };
  }

  orderBy(arr) {
    const orderby = arr[0];
    const orderDir = arr[1].toLowerCase();
    const sortedUser = [...this.state.users].sort((a, b) => {
      if (a[orderby] > b[orderby]) {
        return orderDir === "asc" ? 1 : -1;
      }
      if (a[orderby] < b[orderby]) {
        return orderDir === "asc" ? -1 : 1;
      }
      return 0;
    });

    this.setState({
      users: sortedUser,
    });
  }

  search(term) {
    let currentUsers = this.state.userLookup;
    let pattern = new RegExp("^" + term, "i");
    let filteredUser = currentUsers.filter((item, index) => {
      return pattern.test(item.name);
    });

    this.setState({
      users: filteredUser,
    });
  }

  deleteItem(item) {
    let filteredList = this.state.users.filter((user, index) => {
      return item.name !== user.name;
    });

    let filteredCompleteList = this.state.userLookup.filter((user, index) => {
      return item.name !== user.name;
    });

    this.setState({
      users: filteredList,
      userLookup: filteredCompleteList,
    });
  }

  toggleForm() {
    let currentState = this.state.formState;

    this.setState({
      formState: !currentState,
    });
  }

  addItem(item) {
    this.setState((prevState) => ({
      userLookup: prevState.userLookup.concat(item),
      users: prevState.users.concat(item),
    }));
  }

  render() {
    let heading = {
      fontFamily: "Cambria",
      color: "deepblue",
    };

    let unstyle = {
      display: this.state.formState ? "none" : "block",
    };

    let filterUsers = this.state.users.map((item, index) => {
      return (
        <ListComponent
          key={index}
          item={item}
          onDelete={this.deleteItem.bind(this)}
        />
      );
    });

    return (
      <div>
        <h1 style={heading}>Dev List</h1>
        <p>Application to understand React.js</p>
        <AddUserComponent
          formState={this.state.formState}
          toggleForm={this.toggleForm.bind(this)}
          addItem={this.addItem.bind(this)}
        />
        <div style={unstyle}>
          <SearchComponent
            orderBy={this.state.orderBy}
            orderIn={this.state.orderIn}
            onOrderBY={this.orderBy.bind(this)}
            onSearch={this.search.bind(this)}
          />
        </div>
        <ul style={unstyle} className="item-list">
          {filterUsers}
        </ul>
        <LikeComponent />
      </div>
    );
  }
}

const container = document.getElementById("app");
const root = createRoot(container);
root.render(<App />);
