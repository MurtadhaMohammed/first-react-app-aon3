import { useState } from "react";
import Tag from "../ui/Tag/Tag.jsx";

const Tags = ({ listTags }) => {
  const [selectedTag, setSelectedTag] = useState(null);

  return (
    <div className="tags-list">
      {listTags.map((tag) => (
        <Tag
          isActive={selectedTag === tag ? true : false}
          onClick={() => {
            if (selectedTag === tag) {
              setSelectedTag(null);
            } else {
              setSelectedTag(tag);
            }
          }}
        >
          {tag}
        </Tag>
      ))}
    </div>
  );
};

export default Tags;
