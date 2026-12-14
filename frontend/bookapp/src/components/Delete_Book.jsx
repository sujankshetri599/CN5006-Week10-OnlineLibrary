import React, { useState, useEffect } from "react";
import axios from 'axios';
import { useParams, useNavigate } from "react-router-dom";

export default function DeleteBook() {
  let url = "http://localhost:5000/"
  let params = useParams();          // book id from the URL /Delete/:id
  const navigate = useNavigate();
  const [book, setBook] = useState(null);

  // get the book so the user can see what will be deleted
  useEffect(() => {
    axios.get(url + "getbook/" + params.id)
      .then(res => setBook(res.data))
      .catch(err => console.log(err));
  }, []);

  const OnDelete = () => {
    axios.post(url + "deleteBook/" + params.id)
      .then(res => {
        console.log(res.data);
        navigate("/DisplayBooksF1");
      })
      .catch(err => console.log(err));
  }

  if (!book) return <p>Loading book...</p>;

  return (
    <div style={{ marginTop: 10 }}>
      <h3>Delete Book</h3>
      <p>Are you sure you want to delete <b>{book.booktitle}</b> by {book.author}?</p>
      <button className="btn btn-danger" onClick={OnDelete}>Delete</button>{" "}
      <button className="btn btn-secondary" onClick={() => navigate("/DisplayBooksF1")}>Cancel</button>
    </div>
  );
}
