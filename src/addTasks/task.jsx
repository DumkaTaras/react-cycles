import React, { Component } from "react";
import "./exercise.css";

class Timer extends Component {
  state = {
    time: 0,
    isRunning: false,
  };

    componentDidMount() {
    this.interval = setInterval(() => {
      if (!this.props.isChecked) {
        this.setState((prevState) => ({ time: prevState.time + 1 }));
      }
    }, 1000);
  }

    componentWillUnmount() {
    clearInterval(this.interval);
  }

    render() {
    const { time, isRunning } = this.state;
    return (
      <div className="timer">
        <span>{time} seconds</span>
      </div>
    );
  }
}

class Exercise extends Component {
  state = {
    exercise_name: "",
    isCheck: false,
    filterText: "",
    array_exercise: [],
  };

componentDidMount() {
    const savedExercises = localStorage.getItem("exercises");
    if (savedExercises) {
        this.setState({ array_exercise: JSON.parse(savedExercises) });
    }
}

componentDidUpdate(prevProps, prevState) {
    if (prevState.array_exercise !== this.state.array_exercise) {
        localStorage.setItem("exercises", JSON.stringify(this.state.array_exercise));
    }
}

checkedTask = (event) => {
    const { array_exercise } = this.state;
    const updatedExercises = array_exercise.map((exercise) => {
        if (exercise.name === event.target.value) {
            return { ...exercise, checked: !exercise.checked };
        }
        return exercise;
    });
    this.setState({ array_exercise: updatedExercises });
}

addExercise = () => {
    const { exercise_name, array_exercise } = this.state;
    if (exercise_name.trim() !== "") {
        const newExercise = { name: exercise_name, checked: false };
        this.setState({ array_exercise: [...array_exercise, newExercise], exercise_name: "" });
    }
}

deleteExercise = (id) => {
    const { array_exercise } = this.state;
    const updatedExercises = array_exercise.filter((_, index) => index !== id);
    this.setState({ array_exercise: updatedExercises });
}
handleFilter = (event) => {
    this.setState({ filterText: event.target.value });
}

writeExercise = (event) => {
    this.setState({ exercise_name: event.target.value });
}

  render() {
    const { exercise_name, array_exercise, filterText } = this.state;

    const filteredArray = array_exercise.filter((el) =>
      el.name.toLowerCase().includes(filterText.toLowerCase())
    );

    const tasks_Counter = array_exercise.length;
    const ready_Tasks = array_exercise.filter((el) => el.checked).length;

    let time_counter = 0;

    return (
      <div className="container">
        <div className="task_Counter">
          <h3 className="counter">Всього завдань: {tasks_Counter}</h3>
          <h3 className="counter">Виконаних завдань: {ready_Tasks}</h3>
        </div>

        <h1>Додайте завдання до списку</h1>

        <input
          onChange={this.writeExercise}
          type="text"
          value={exercise_name}
          className="input_Name"
        />

        <button className="add_Exrercise" onClick={this.addExercise}>
          Додати
        </button>

        <div className="filter">
          <p>Фільтрування по імені:</p>
          <input
            onChange={this.handleFilter}
            type="text"
            className="filter_Name"
            value={filterText}
          />
        </div>

        <div className="list_container">
          <ul className="list">
            {filteredArray.map((el, id) => (
              <li key={id}>
                <div className="exercise-box">
                  <input
                    type="checkbox"
                    value={el.name}
                    checked={el.checked}
                    onChange={this.checkedTask}
                    className="checkbox"
                  />

                  <p className={el.checked ? "done_true" : ""}>
                    {el.name}
                  </p>

                  <Timer isChecked={el.checked} />

                  <button
                    className="delete-exercise"
                    onClick={() => this.deleteExercise(id)}
                  >
                    Видалити
                  </button>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </div>
    );
  }
}

export default Exercise;