import React, { useEffect, useState } from "react";
import Card from "./Card";

const Newsapp = () => {
  const [search, setsearch] = useState("india");
  const [newsdata, setnewsdata] = useState();

  const api_key = "9dbcd146c4744585b704000632065116";

  const getdata = async () => {
    const response = await fetch(
      `https://newsapi.org/v2/everything?q=${search}&apiKey=${api_key}`,
    );
    const joindata = await response.json();
    console.log(joindata);
    setnewsdata(joindata.articles)
  };

  useEffect(() => {
    getdata();
  }, []);

  const handelInput = (e) => {
    console.log(e.target.value);
    setsearch(e.target.value);
  };

  const userinput = (e) => {
    setsearch(e.target.value);
  };

  return (
    <div>
      <nav>
        <div>
          <h1>Trandy News</h1>
        </div>
        <ul>
          <a>All news</a>
          <a>Tranding news</a>
        </ul>
        <div className="searchbar">
          <input
            type="text"
            placeholder="Search News"
            value={search}
            onChange={handelInput}
          />
          <button onClick={getdata}>Search</button>
        </div>
      </nav>
      <div className="head">
        <p>Stay Update with trendy news !</p>
      </div>
      <div className="categoryBtn">
        <button onClick={userinput} value={"sport"}>
          Sport
        </button>
        <button onClick={userinput} value={"politics"}>
          Politics
        </button>
        <button onClick={userinput} value={"enterteinment"}>
          Enterteinment
        </button>
        <button onClick={userinput} value={"health"}>
          Health
        </button>
        <button onClick={userinput} value={"Fitness"}>
          Fitness
        </button>
      </div>
      <div>{newsdata ? <Card data={newsdata} /> : null}</div>
    </div>
  );
};

export default Newsapp;
