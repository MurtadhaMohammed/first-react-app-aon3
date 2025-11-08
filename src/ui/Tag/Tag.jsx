import "./Tag.css";

const Tag = ({ isActive = false, onClick, children }) => {
  return (
    <div
      className="ui-tag"
      style={{
        background: isActive ? "#92B6FF" : "#142037",
        color: isActive ? "#111620" : "#7A90BB",
      }}
      onClick={onClick}
    >
      {children}
    </div>
  );
};

export default Tag;
