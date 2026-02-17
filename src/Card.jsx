import React from "react";

const Card = (props) => {
  console.log(props.data);
  return (
    <div className="cardcontainer">
      {props.data.map((curitm, index) => {
        if (!curitm.urlToImage) {
          return null;
        } else {
          return (
            <div className="card">
              <img src={curitm.urlToImage} />
              <div className="content">
                <a className="title" onClick={() => window.open(curitm.url)}>
                  {curitm.title}
                </a>
                <p>{curitm.description}</p>
                <button onClick={() => window.open(curitm.url)}>
                  Read More
                </button>
              </div>
            </div>
          );
        }
      })}
    </div>
  );
};

export default Card;
