import React from "react";
import { useState } from "react";

function SearchForm() {
  const [keyword, setKeyword] = useState("");

  const handleChange = (e) => {
    setKeyword(e.target.value);
  };

  return (
    <>
      <h2>Search Form</h2>
      <form>
        <input
          type="text"
          onChange={handleChange}
          placeholder="Search by keywords..."
        />
        <input type="submit" value={"Search"} />
      </form>
      <p>Your search keyword is: {keyword}</p>
    </>
  );
}

export default SearchForm;
