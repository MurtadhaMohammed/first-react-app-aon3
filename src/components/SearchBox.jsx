import { IoSearchOutline } from "react-icons/io5";

const SearchBox = ({ q, setQ }) => {
  return (
    <div className="search-box">
      <div className="search-icon">
        <IoSearchOutline />
      </div>
      <input
        value={q}
        onChange={(e) => setQ(e.target.value)}
        type="text"
        placeholder="Search recipes..."
      />
    </div>
  );
};

export default SearchBox;
