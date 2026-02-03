import { useEffect, useState } from "react";

const EachItem = () => {
  const [values, setValues] = useState([]);
  useEffect(() => {
    fetchedData();
  }, []);

  const fetchedData = async () => {
    const data = await fetch("https://apis.ccbp.in/blogs/2");
    const response = await data.json();
    setValues(response);
    console.log(data);
  };
  return (
    <div>
      <h1>{values.title}</h1>
      <img src={values.image_url} />
      <img src={values.author_url} />
      <p>{values.author}</p>
      <p>{values.content}</p>
    </div>
  );
};
export default EachItem;
