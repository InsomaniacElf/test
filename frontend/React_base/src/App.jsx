//  Time: 15 mins
// Question:
// Using the ReactJS framework, create a form with a submit button and 3 input fields:
// Firstname
// Lastname
// Email
// Requirements:
// When data is submitted, the data should be displayed in a table with the following columns:
// Firstname
// Last name
// Email
// Submissions Count
// When a valid Email is submitted multiple times increment the submissions count accordingly instead of inserting a new row








import reactLogo from './assets/react.svg'
import './App.css'
import { useState } from 'react'



function MyForm() {
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    count : 0
  });
  const [users, setUsers] = useState([]);

  const handleChange = (event) => {
    const {name, value} = event.target;
    setFormData(prevFormData => ({
      ...prevFormData,
      [name]: value
    }));
  };
  const handleSubmit = (event) => {
    event.preventDefault();

    setUsers(prevUsers => {
      const existingUser = prevUsers.find(
        user => user.email === formData.email
      );

      if (existingUser) {
        return prevUsers.map(user =>
          user.email === formData.email
            ? { ...user, count: user.count + 1 }
            : user
        );
      }

      return [...prevUsers, { ...formData, count: 1 }];
    });

    setFormData({
      firstName: "",
      lastName: "",
      email: "",
      count: 0
    });
  };


  return (
    <div>
      <form onSubmit={handleSubmit}>
        <input
        name = "firstName"
        type="text"
        placeholder="First Name"
        value={formData.firstName}
        onChange={handleChange}
        />
        <input
        name = "lastName"
        type="text"
        placeholder="Last Name"
        value={formData.lastName}
        onChange={handleChange}
        />
        <input
        name = "email"
        type="email"
        placeholder = "Email"
        value = {formData.email}
        onChange={handleChange}
        />
        <button type="submit">Submit</button>
    </form>
    <table>
      <thead>
        <tr>
          <th>First Name</th>
          <th>Last Name</th>
          <th>Email</th>
          <th>Submissions Count</th>
        </tr>
      </thead>
      <tbody>
        {users.map((user, index) => (
          <tr key={index}>
            <td>{user.firstName}</td>
            <td>{user.lastName}</td>
            <td>{user.email}</td>
            <td>{user.count}</td>
            </tr>
        ))}
        </tbody>
    </table>

    </div>

  );
}

function App(){
  return(
    <div className="App">
      <MyForm />
    </div>
  )

}

export default App;