import React from "react";
import "./css/form.css";

class AddUserComponent extends React.Component {
  constructor(props) {
    super(props);
    this.inputName = React.createRef();
    this.inputExperience = React.createRef();
    this.inputSkillJava = React.createRef();
    this.inputSkillSpring = React.createRef();
    this.inputSkillHibernate = React.createRef();
    this.inputRole = React.createRef();

    this.toggleAddForm = this.toggleAddForm.bind(this);
    this.submitHandler = this.submitHandler.bind(this);
  }

  toggleAddForm() {
    this.props.toggleForm();
  }

  submitHandler(evt) {
    evt.preventDefault();

    let skills = [];

    if (this.inputSkillJava.current && this.inputSkillJava.current.checked) {
      skills.push(this.inputSkillJava.current.value);
    }
    if (
      this.inputSkillSpring.current &&
      this.inputSkillSpring.current.checked
    ) {
      skills.push(this.inputSkillSpring.current.value);
    }
    if (
      this.inputSkillHibernate.current &&
      this.inputSkillHibernate.current.checked
    ) {
      skills.push(this.inputSkillHibernate.current.value);
    }
    this.props.addItem({
      name: this.inputName.current ? this.inputName.current.value : "",
      exprience: this.inputExperience.current
        ? this.inputExperience.current.value
        : "",
      skills: skills,
      role: this.inputRole.current ? this.inputRole.current.value : "",
    });
    this.toggleAddForm();
  }

  render() {
    let formVisibility = {
      display: this.props.formState ? "block" : "none",
    };

    return (
      <div>
        <button
          className="action-item action-item--block"
          onClick={this.toggleAddForm}
        >
          {" "}
          Add user component{" "}
        </button>
        <div className="add-user-form" style={formVisibility}>
          <form onSubmit={this.submitHandler} className="form form-add-user">
            <ul className="item-list">
              <li className="item-group">
                <label htmlFor="name" className="sm-Input">
                  Name
                </label>
                <input
                  id="name"
                  type="text"
                  placeholder="Enter your name here"
                  ref={this.inputName}
                  className="lg-Input"
                />
              </li>
              <li className="item-group">
                <label htmlFor="experience" className="sm-Input">
                  Experience(Yrs)
                </label>
                <input
                  id="experience"
                  type="number"
                  min="0"
                  max="60"
                  ref={this.inputExperience}
                  className="lg-Input"
                />
              </li>
              <li className="item-group">
                <span className="label sm-Input">Skills</span>
                <span>
                  <label>
                    <input
                      id="java"
                      type="checkbox"
                      value="java"
                      ref={this.inputSkillJava}
                    />
                    Java
                  </label>
                  <label>
                    <input
                      id="Spring"
                      type="checkbox"
                      value="spring"
                      ref={this.inputSkillSpring}
                    />
                    Spring
                  </label>
                  <label>
                    <input
                      id="Hibernate"
                      type="checkbox"
                      value="hibernate"
                      ref={this.inputSkillHibernate}
                    />
                    Hibernate
                  </label>
                </span>
              </li>
              <li className="item-group">
                <label htmlFor="role" className="sm-Input">
                  Role
                </label>
                <input
                  id="role"
                  type="text"
                  placeholder="Enter your desigantion/role here"
                  ref={this.inputRole}
                  className="lg-Input"
                />
              </li>
              <li className="item-group item-group-noborder">
                <button className="action-item" type="submit">
                  Add
                </button>
                <button className="action-item" type="reset">
                  Clear
                </button>
              </li>
            </ul>
          </form>
        </div>
      </div>
    );
  }
}

export default AddUserComponent;
