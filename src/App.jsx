import React, { Component } from "react";
import Exercises from "./addTasks/task";
import "./App.css";

class UserTask extends Component {
  // constructor(props) {
  //   super(props);
  //   this.state = {
  //     taskName: "",
  //     priority: "",
  //   };

  // }
  // componentDidMount() {
  //   console.log("Component mounted");
  //   const savedTaskName = localStorage.getItem("taskName");
  //   const savedPriority = localStorage.getItem("priority");
  //   if (savedTaskName) {
  //     this.setState({ taskName: savedTaskName });
  //   }
  //   if (savedPriority) {
  //     this.setState({ priority: savedPriority });
  //   }
  // }
  
  // componentDidUpdate(prevProps, prevState) {
  //   if (prevState.taskName !== this.state.taskName) {
  //     localStorage.setItem("taskName", this.state.taskName);
  //   }
  //   if (prevState.priority !== this.state.priority) {
  //     localStorage.setItem("priority", this.state.priority);
  //   }
  // }

  // handleTaskNameChange = (event) => {
  //   this.setState({ taskName: event.target.value });
  // };

  // handlePriorityChange = (event) => {
  //   this.setState({ priority: event.target.value });
  // };

  // render() {
  //   return (
  //     <div className="user-task">
  //       <h2>User Task</h2>
  //       <input
  //         type="text"
  //         placeholder="Task Name"
  //         value={this.state.taskName}
  //         onChange={this.handleTaskNameChange}
  //       />
  //       <select value={this.state.priority} onChange={this.handlePriorityChange}>
  //         <option value="">Select Priority</option>
  //         <option value="Low">Low</option>
  //         <option value="Medium">Medium</option>
  //         <option value="High">High</option>
  //       </select>

  //       <div className="tasks">
  //         <h3>Current Task:</h3>
  //         <p>Task Name: {this.state.taskName}</p>
  //         <p>Priority: {this.state.priority}</p>
  //       </div>
  //     </div>
  //   );
  // }
  render(){
    return(
      <div className="app">
        <Exercises />
      </div>
    )
  }
}

export default UserTask;
