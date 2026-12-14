import React from "react";
import { Link } from "react-router-dom";

// draws one table row per book
function ShowBooks(props) {
  return props.books.map((book) => (
    <tr key={book._id}>
      <td>{book.booktitle}</td>
      <td>{book.author}</td>
      <td>{book.Topic}</td>
      <td>{book.formate}</td>
      <td>{book.PubYear}</td>
      <td>
        <Link to={"/edit/" + book._id}>Edit</Link>
      </td>
      <td>
        <Link to={"/Delete/" + book._id}>Delete</Link>
      </td>
    </tr>
  ));
}

export default function DisplayData(props) {
  return (
    <div>
      <h3>Book List</h3>
      <table className="table table-striped" style={{ marginTop: 20 }}>
        <thead>
          <tr>
            <th>Title</th>
            <th>Author</th>
            <th>Topic</th>
            <th>Format</th>
            <th>Pub Year</th>
            <th colSpan="2">Action</th>
          </tr>
        </thead>
        <tbody>
          <ShowBooks books={props.Books} />
        </tbody>
      </table>
    </div>
  );
}
