import { useEffect, useState } from "react";
import "./App.css";
import SearchBox from "./components/SearchBox";
import Tags from "./components/Tags";

let list = [
  "Dinner",
  "Quick dinners",
  "Reasonably priced",
  "Kid friendly",
  "Pasta",
  "Get ingredients",
  "Weekday",
  "Fish",
  "Vegetarian",
  "Supper",
  "Salads",
  "Chicken",
  "Grill",
  "Taco",
  "Pizza",
  "Seafood",
  "Beef",
  "Dessert",
];

const App = () => {
  const [listTags, setListTags] = useState(list);
  const [queySearch, setQuerySearch] = useState("");

  useEffect(() => {
    if (queySearch === "") {
      setListTags(list);
    } else {
      const filteredTags = list.filter((tag) =>
        tag.toLowerCase().includes(queySearch.toLowerCase())
      );
      setListTags(filteredTags);
    }
  }, [queySearch]);

  return (
    <div>
      <div className="main-card">
        <div className="main-card-content">
          <p>All recipes / Vegetarian</p>
          <h2>All recipes / Vegetarian</h2>
          <SearchBox q={queySearch} setQ={(val) => setQuerySearch(val)} />
          <Tags listTags={listTags} />
        </div>
      </div>
    </div>
  );
};

export default App;
