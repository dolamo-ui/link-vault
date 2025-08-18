// File: src/components/BookmarkForm.tsx
import React, { useState, useEffect, useRef } from "react";
import styles from "./Bookmarkform.module.css";

type Bookmark = {
  id: string;
  folder: string;
  title: string;
  link: string;
  description: string;
  tag: string;
  timestamp: string;
};

type BookmarkFormProps = {
  searchQuery: string;
};

const folders = [
  { value: "bookmark1", label: "Bookmark (1)" },
  { value: "bookmark2", label: "Bookmark (2)" },
  { value: "bookmark3", label: "Bookmark (3)" },
];

const BookmarkForm: React.FC<BookmarkFormProps> = ({ searchQuery }) => {
  const [bookmarks, setBookmarks] = useState<Bookmark[]>([]);
  const [formData, setFormData] = useState({
    folder: folders[0].value,
    title: "",
    link: "",
    description: "",
    tag: "",
  });
  const [isEditing, setIsEditing] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);

  const titleRef = useRef<HTMLInputElement>(null);
  const bookmarkDisplayRef = useRef<HTMLDivElement>(null); // ⭐️ Ref to display section

  useEffect(() => {
    const saved = localStorage.getItem("bookmarks");
    if (saved) setBookmarks(JSON.parse(saved));
  }, []);

  useEffect(() => {
    localStorage.setItem("bookmarks", JSON.stringify(bookmarks));
  }, [bookmarks]);

 
  useEffect(() => {
  const timeout = setTimeout(() => {
    if (searchQuery.trim() && bookmarkDisplayRef.current) {
      bookmarkDisplayRef.current.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  }, 700); // Delay 300ms after typing

  return () => clearTimeout(timeout); // Cleanup on unmount or before re-run
}, [searchQuery]);


  function getCurrentTimestamp() {
    return new Date().toLocaleString();
  }

  const handleInputChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>
  ) => {
    setFormData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    const { folder, title, link, description, tag } = formData;

    if (!folder || !title.trim() || !link.trim() || !description.trim() || !tag.trim()) {
      alert("Please fill in all fields before submitting the form.");
      return;
    }

    if (isEditing && editingId) {
      setBookmarks((prev) =>
        prev.map((b) =>
          b.id === editingId
            ? { ...b, folder, title, link, description, tag, timestamp: getCurrentTimestamp() }
            : b
        )
      );
      setIsEditing(false);
      setEditingId(null);
    } else {
      const newBookmark: Bookmark = {
        id: crypto.randomUUID(),
        folder,
        title,
        link,
        description,
        tag,
        timestamp: getCurrentTimestamp(),
      };
      setBookmarks((prev) => [...prev, newBookmark]);
    }

    setFormData({
      folder: folders[0].value,
      title: "",
      link: "",
      description: "",
      tag: "",
    });
  };

  const handleDelete = (id: string) => {
    if (window.confirm("Are you sure you want to delete this bookmark?")) {
      setBookmarks((prev) => prev.filter((b) => b.id !== id));
      if (id === editingId) {
        setIsEditing(false);
        setEditingId(null);
        setFormData({
          folder: folders[0].value,
          title: "",
          link: "",
          description: "",
          tag: "",
        });
      }
    }
  };

  const handleEdit = (bookmark: Bookmark) => {
    setIsEditing(true);
    setEditingId(bookmark.id);
    setFormData({
      folder: bookmark.folder,
      title: bookmark.title,
      link: bookmark.link,
      description: bookmark.description,
      tag: bookmark.tag,
    });
    setTimeout(() => {
      titleRef.current?.focus();
    }, 0);
  };

  const filteredBookmarks = bookmarks.filter((b) => {
    const query = searchQuery.toLowerCase();
    return (
      b.title.toLowerCase().includes(query) ||
      b.description.toLowerCase().includes(query) ||
      b.tag.toLowerCase().includes(query)
    );
  });

  const groupedBookmarks = folders.map((folder) => ({
    ...folder,
    items: filteredBookmarks.filter((b) => b.folder === folder.value),
  }));

  return (
    <section className={styles.bookmarkFormSection}>
      <h2>{isEditing ? "Edit Bookmark" : "Add New Bookmark"}</h2>

      <div className={styles.folderGroup}>
        <label htmlFor="folder">Choose a folder:</label>
        <select
          id="folder"
          name="folder"
          value={formData.folder}
          onChange={handleInputChange}
          className={styles.folderSelect}
        >
          {folders.map((f) => (
            <option key={f.value} value={f.value}>
              {f.label}
            </option>
          ))}
        </select>
      </div>

      <form id="bookmark-form" onSubmit={handleSubmit}>
        <div className={styles.formGroup}>
          <label htmlFor="title" className={styles.titleLabel}>
            Title
          </label>
          <input
            type="text"
            id="title"
            name="title"
            placeholder="Enter bookmark title"
            value={formData.title}
            onChange={handleInputChange}
            ref={titleRef}
          />
        </div>

        <div className={styles.formGroup}>
          <label htmlFor="link" className={styles.linkLabel}>
            Link
          </label>
          <input
            type="url"
            id="link"
            name="link"
            placeholder="https://Example.com"
            value={formData.link}
            onChange={handleInputChange}
          />
        </div>

        <div className={styles.formGroup}>
          <label htmlFor="description" className={styles.descriptesLabel}>
            Descriptes
          </label>
          <input
            type="text"
            id="description"
            name="description"
            placeholder="What is this bookmark about?"
            value={formData.description}
            onChange={handleInputChange}
          />
        </div>

        <div className={styles.formGroup}>
          <label htmlFor="tag" className={styles.tagLabel}>
            Tag
          </label>
          <input
            type="text"
            id="tag"
            name="tag"
            placeholder="Separate multiple tags with commas"
            value={formData.tag}
            onChange={handleInputChange}
          />
        </div>

        <button type="submit">{isEditing ? "Save Changes" : "+ Save Bookmark"}</button>
      </form>

      {/* 📚 Display Bookmarks */}
      <div
        id="bookmark-display"
        style={{ marginTop: "30px", textAlign: "left" }}
        ref={bookmarkDisplayRef} // ⭐️ Add ref here
      >
        <h2 style={{ fontSize: "24px", marginBottom: "20px", color: "#333" }}>Saved Bookmarks</h2>

        {groupedBookmarks.map((folderGroup) => (
          <div key={folderGroup.value} id={`folder-${folderGroup.value}`} style={{ marginBottom: "30px" }}>
            <h3>{folderGroup.label}</h3>
            {folderGroup.items.length === 0 ? (
              <p>No bookmarks in this folder.</p>
            ) : (
              <ul>
                {folderGroup.items.map((bookmark) => (
                  <li
                    key={bookmark.id}
                    className="bookmark-item"
                    style={{
                      border: "1px solid #ccc",
                      padding: "12px",
                      marginBottom: "8px",
                      borderRadius: "8px",
                      position: "relative",
                    }}
                  >
                    <strong>Title: {bookmark.title}</strong>
                    <br />
                    <strong>
                      Visit Link:{" "}
                      <a href={bookmark.link} target="_blank" rel="noreferrer">
                        {bookmark.link}
                      </a>
                    </strong>
                    <br />
                    <strong>Description: </strong>
                    <em>{bookmark.description}</em>
                    <br />
                    <strong>
                      Tags: <small className={styles.tag}>{bookmark.tag}</small>
                    </strong>
                    <br />
                    <strong>
                      Saved: <small className={styles.timestamp}>{bookmark.timestamp}</small>
                    </strong>

                    <div
                      className="bookmark-buttons"
                      style={{ position: "absolute", right: "10px", top: "10px" }}
                    >
                      <button type="button" onClick={() => handleEdit(bookmark)}>
                        Edit
                      </button>
                      <button type="button" onClick={() => handleDelete(bookmark.id)}>
                        Delete
                      </button>
                    </div>
                  </li>
                ))}
              </ul>
            )}
          </div>
        ))}
      </div>
    </section>
  );
};

export default BookmarkForm;
