import { useNavigate } from "react-router-dom";
import { addBook } from "../services/bookService";
import { toast } from "react-toastify";
import { useFormik } from "formik";
import * as Yup from "yup";

function AddBookPage() {

  const navigate = useNavigate();

  // ✅ VALIDATION SCHEMA (YUP)
  const validationSchema = Yup.object({

    title: Yup.string()
      .min(3, "Minimum 3 characters")
      .required("Title is required"),

    author: Yup.string()
      .matches(/^[a-zA-Z\s]+$/, "Only letters allowed")
      .required("Author is required"),

    isbn: Yup.string()
      .matches(/^\d{10}(\d{3})?$/, "Must be 10 or 13 digits")
      .required("ISBN required"),

    totalCopies: Yup.number()
      .positive("Must be greater than 0")
      .required("Required"),

    availableCopies: Yup.number()
      .min(0, "Cannot be negative")
      .required("Required")
      .test(
        "less-than-total",
        "Cannot exceed total copies",
        function (value) {
          return value <= this.parent.totalCopies;
        }
      ),

    imageUrl: Yup.string()
      .url("Invalid URL")
      .nullable(),

    categoryId: Yup.number()
      .required("Category required"),

    description: Yup.string()
  });

  // ✅ FORMIK SETUP
  const formik = useFormik({

    initialValues: {
      title: "",
      author: "",
      isbn: "",
      totalCopies: "",
      availableCopies: "",
      description: "",
      imageUrl: "",
      categoryId: ""
    },

    validationSchema,

    onSubmit: async (values) => {

      try {

        await addBook({
          ...values,
          totalCopies: Number(values.totalCopies),
          availableCopies: Number(values.availableCopies),
          categoryId: Number(values.categoryId)
        });

        toast.success("Book added successfully");
        navigate("/books");

      } catch (error) {

        toast.error(
          error.response?.data?.message || "Failed to add book"
        );

      }

    }

  });

  return (

    <div className="container mt-5">
      <div className="col-md-6 mx-auto">

        <h3 className="mb-4 text-center">Add Book</h3>

        <form onSubmit={formik.handleSubmit}>

          {/* TITLE */}
          <input
            type="text"
            name="title"
            placeholder="Title"
            className={`form-control mb-2 ${
              formik.touched.title && formik.errors.title ? "is-invalid" : ""
            }`}
            {...formik.getFieldProps("title")}
          />
          <div className="invalid-feedback">
            {formik.errors.title}
          </div>

          {/* AUTHOR */}
          <input
            type="text"
            name="author"
            placeholder="Author"
            className={`form-control mb-2 ${
              formik.touched.author && formik.errors.author ? "is-invalid" : ""
            }`}
            {...formik.getFieldProps("author")}
          />
          <div className="invalid-feedback">
            {formik.errors.author}
          </div>

          {/* ISBN */}
          <input
            type="text"
            name="isbn"
            placeholder="ISBN"
            className={`form-control mb-2 ${
              formik.touched.isbn && formik.errors.isbn ? "is-invalid" : ""
            }`}
            {...formik.getFieldProps("isbn")}
          />
          <div className="invalid-feedback">
            {formik.errors.isbn}
          </div>

          {/* TOTAL */}
          <input
            type="number"
            name="totalCopies"
            placeholder="Total Copies"
            className={`form-control mb-2 ${
              formik.touched.totalCopies && formik.errors.totalCopies ? "is-invalid" : ""
            }`}
            {...formik.getFieldProps("totalCopies")}
          />
          <div className="invalid-feedback">
            {formik.errors.totalCopies}
          </div>

          {/* AVAILABLE */}
          <input
            type="number"
            name="availableCopies"
            placeholder="Available Copies"
            className={`form-control mb-2 ${
              formik.touched.availableCopies && formik.errors.availableCopies ? "is-invalid" : ""
            }`}
            {...formik.getFieldProps("availableCopies")}
          />
          <div className="invalid-feedback">
            {formik.errors.availableCopies}
          </div>

          {/* IMAGE */}
          <input
            type="text"
            name="imageUrl"
            placeholder="Image URL"
            className={`form-control mb-2 ${
              formik.touched.imageUrl && formik.errors.imageUrl ? "is-invalid" : ""
            }`}
            {...formik.getFieldProps("imageUrl")}
          />
          <div className="invalid-feedback">
            {formik.errors.imageUrl}
          </div>

          {/* CATEGORY */}
          <input
            type="number"
            name="categoryId"
            placeholder="Category ID"
            className={`form-control mb-2 ${
              formik.touched.categoryId && formik.errors.categoryId ? "is-invalid" : ""
            }`}
            {...formik.getFieldProps("categoryId")}
          />
          <div className="invalid-feedback">
            {formik.errors.categoryId}
          </div>

          {/* DESCRIPTION */}
          <textarea
            name="description"
            placeholder="Description"
            className="form-control mb-3"
            rows="3"
            {...formik.getFieldProps("description")}
          />

          <button type="submit" className="btn btn-success w-100">
            Add Book
          </button>

        </form>

      </div>
    </div>

  );

}

export default AddBookPage;