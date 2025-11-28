import React, { useState } from "react";

function FeedbackForm() {
  const [formData, setFormData] = useState({
    name: "",
    course: "",
    rating: "",
    comments: "",
    file: null,
  });

  const [errors, setErrors] = useState({});
  const [success, setSuccess] = useState(false);

  // Handle field changes
  const handleChange = (e) => {
    const { name, value, files } = e.target;

    setFormData({
      ...formData,
      [name]: files ? files[0] : value,
    });
  };

  // Validation function
  const validateForm = () => {
    const newErrors = {};

    if (!formData.name.trim()) newErrors.name = "Name is required";
    if (!formData.course.trim()) newErrors.course = "Course is required";
    if (!formData.rating) newErrors.rating = "Rating is required";
    if (!formData.comments.trim()) newErrors.comments = "Comments required";
    if (!formData.file) newErrors.file = "File upload is required";

    setErrors(newErrors);

    return Object.keys(newErrors).length === 0;
  };

  // Handle submit
  const handleSubmit = (e) => {
    e.preventDefault();

    if (validateForm()) {
      console.log("📌 Submitted Data:", formData);

      setSuccess(true);

      // clear form
      setFormData({
        name: "",
        course: "",
        rating: "",
        comments: "",
        file: null,
      });

      setErrors({});
    }
  };

  const styles = {
    formContainer: { maxWidth: "400px", margin: "20px auto", padding: "20px", border: "1px solid #ccc", borderRadius: "10px" },
    input: { width: "100%", padding: "8px", margin: "6px 0" },
    button: { padding: "10px 20px", background: "blue", color: "#fff", border: "none", cursor: "pointer", borderRadius: "6px" },
    error: { color: "red", fontSize: "14px" },
    success: { color: "green", marginTop: "10px", fontWeight: "bold" }
  };

  return (
    <div style={styles.formContainer}>
      <h2>Student Feedback Form</h2>

      <form onSubmit={handleSubmit}>
        {/* NAME */}
        <input
          type="text"
          name="name"
          placeholder="Enter your name"
          value={formData.name}
          onChange={handleChange}
          style={styles.input}
        />
        {errors.name && <div style={styles.error}>{errors.name}</div>}

        {/* COURSE */}
        <input
          type="text"
          name="course"
          placeholder="Enter course name"
          value={formData.course}
          onChange={handleChange}
          style={styles.input}
        />
        {errors.course && <div style={styles.error}>{errors.course}</div>}

        {/* RATING */}
        <input
          type="number"
          name="rating"
          placeholder="Rating (1–5)"
          value={formData.rating}
          onChange={handleChange}
          style={styles.input}
        />
        {errors.rating && <div style={styles.error}>{errors.rating}</div>}

        {/* COMMENTS */}
        <textarea
          name="comments"
          placeholder="Write comments..."
          value={formData.comments}
          onChange={handleChange}
          style={styles.input}
        ></textarea>
        {errors.comments && <div style={styles.error}>{errors.comments}</div>}

        {/* FILE UPLOAD */}
        <input
          type="file"
          name="file"
          onChange={handleChange}
          style={styles.input}
        />
        {errors.file && <div style={styles.error}>{errors.file}</div>}

        <button type="submit" style={styles.button}>Submit</button>
      </form>

      {/* SUCCESS MESSAGE */}
      {success && (
        <div style={styles.success}>
          ✔ Feedback submitted successfully!
        </div>
      )}
    </div>
  );
}

export default FeedbackForm;



