import React, { useState, useEffect } from "react";
import axios from 'axios';
import DisplayData from "./DisplayData";

export default function FncDisplayBooks() {
  const [Books, setBooks] = useState([]);

  // runs once: get all books from the REST API
  useEffect(() => {
    axios.get("http://localhost:5000/allbooks")
      .then(res => setBooks(res.data))
      .catch(err => console.log(err));
  }, []);

  return <DisplayData Books={Books} />;
}
