import React, { useState, useEffect } from "react";
import axios from 'axios';
import { useParams, useNavigate } from "react-router-dom";

export default function Book_UpDateForm() {
  let url = "http://localhost:5000/"
  let params = useParams();          // book id from the URL /edit/:id
  const navigate = useNavigate();
  const [state, setState] = useState({
    booktitle: "",
    author: "",
    formate: "",
    Topic: "",
    PubYear: 1990,
  });
  const [loaded, setLoaded] = useState(false);

  // runs once: get the selected book and put it in state
  useEffect(() => {
    axios.get(url + "getbook/" + params.id)
      .then(res => {
        setState(res.data);
        setLoaded(true);
      })
      .catch(err => console.log(err));
  }, []);

  const handleChange = (e) => {
    setState({
      ...state,
      [e.target.name]: e.target.value,
    });
  };

  const OnSubmit = (e) => {
    e.preventDefault();
    const bookdata = {
      booktitle: state.booktitle,
      PubYear: state.PubYear,
      author: state.author,
      Topic: state.Topic,
      formate: state.formate
    }
    axios.post(url + "updatebook/" + params.id, bookdata)
      .then(res => {
        console.log(res.data);
        navigate("/DisplayBooksF1");
      })
      .catch(err => console.log(err));
  }

  if (!loaded) return <p>Loading book...</p>;

  return (
    <div style={{ marginTop: 10 }}>
      <h3>Update Book</h3>
      <form onSubmit={OnSubmit}>
        <div className="form-group">
          <label>Book Title: </label>
          <input className="form-control" type="text" name="booktitle"
            value={state.booktitle} onChange={handleChange} />
        </div>
        <div className="form-group">
          <label>Book Authors: </label>
          <input className="form-control" name="author"
            value={state.author} onChange={handleChange} />
        </div>
        <div className="form-group">
          <label>
            Pick Book topic :{" "}
            <select className="form-control" name="Topic"
              value={state.Topic} onChange={handleChange}>
              <option value="">-- Select --</option>
              <option value="Computer Science">CS</option>
              <option value="Programming">Programming</option>
              <option value="Data Science">Data Science</option>
              <option value="AI">AI</option>
              <option value="Engineering">Engineering</option>
            </select>
          </label>
        </div>
        <div className="form-group">
          <label>Formate: </label>
          <div className="form-check form-check-inline">
            <input className="form-check-input" type="radio" name="formate" value="Hard Copy"
              checked={state.formate === "Hard Copy"} onChange={handleChange} />
            <label className="form-check-label"> Hard Copy </label>
          </div>
          <div className="form-check form-check-inline">
            <input className="form-check-input" type="radio" name="formate" value="Electronic Copy"
              checked={state.formate === "Electronic Copy"} onChange={handleChange} />
            <label className="form-check-label"> Electronic Copy</label>
          </div>
        </div>
        <div>
          <label>
            Publication Year (between 1980 and 2025): {state.PubYear}
            <input type="range" name="PubYear" min="1980" max="2025"
              value={state.PubYear} onChange={handleChange} />
          </label>
        </div>
        <div className="form-group">
          <center>
            <input type="submit" value="Update this book" className="btn btn-primary" />
          </center>
        </div>
      </form>
    </div>
  );
}
