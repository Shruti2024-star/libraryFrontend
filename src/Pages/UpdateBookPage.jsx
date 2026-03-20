import { useEffect } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { getBookById, updateBook } from "../services/bookService";
import { toast } from "react-toastify";
import { useFormik } from "formik";
import * as Yup from "yup";

function UpdateBookPage() {

  const { id } = useParams();
  const navigate = useNavigate();

  // ✅ VALIDATION
  const validationSchema = Yup.object({

    title: Yup.string()
      .min(3, "Minimum 3 characters")
      .required("Title required"),

    author: Yup.string()
      .matches(/^[a-zA-Z\s]+$/, "Only letters allowed")
      .required("Author required"),

    isbn: Yup.string()
      .matches(/^\d{10}(\d{3})?$/, "Must be 10 or 13 digits")
      .required("ISBN required"),

    totalCopies: Yup.number()
      .positive("Must be > 0")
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

    description: Yup.string()
  });

  // ✅ FORMIK
  const formik = useFormik({

    initialValues: {
      title: "",
      author: "",
      isbn: "",
      totalCopies: "",
      availableCopies: "",
      description: "",
      imageUrl: ""
    },

    validationSchema,

    onSubmit: async (values) => {

      try {

        await updateBook(id, {
          ...values,
          totalCopies: Number(values.totalCopies),
          availableCopies: Number(values.availableCopies)
        });

        toast.success("Book updated successfully");
        navigate(`/books/${id}`);

      } catch (error) {

        toast.error(
          error.response?.data?.message || "Update failed"
        );

      }

    }

  });

  // ✅ LOAD DATA INTO FORMIK
  useEffect(() => {

    const fetchBook = async () => {

      try {

        const res = await getBookById(id);
        const data = res.data;

        formik.setValues({
          title: data.title || "",
          author: data.author || "",
          isbn: data.isbn || "",
          totalCopies: data.totalCopies || "",
          availableCopies: data.availableCopies || "",
          description: data.description || "",
          imageUrl: data.imageUrl || ""
        });

      } catch {
        toast.error("Failed to load book");
      }

    };

    fetchBook();

  }, [id]);

  return (

    <div className="container mt-5">
      <div className="col-md-6 mx-auto">

        <h3 className="mb-4 text-center">Update Book</h3>

        <form onSubmit={formik.handleSubmit}>

          {/* TITLE */}
          <input
            className={`form-control mb-2 ${
              formik.touched.title && formik.errors.title ? "is-invalid" : ""
            }`}
            placeholder="Title"
            {...formik.getFieldProps("title")}
          />
          <div className="invalid-feedback">
            {formik.errors.title}
          </div>

          {/* AUTHOR */}
          <input
            className={`form-control mb-2 ${
              formik.touched.author && formik.errors.author ? "is-invalid" : ""
            }`}
            placeholder="Author"
            {...formik.getFieldProps("author")}
          />
          <div className="invalid-feedback">
            {formik.errors.author}
          </div>

          {/* ISBN */}
          <input
            className={`form-control mb-2 ${
              formik.touched.isbn && formik.errors.isbn ? "is-invalid" : ""
            }`}
            placeholder="ISBN"
            {...formik.getFieldProps("isbn")}
          />
          <div className="invalid-feedback">
            {formik.errors.isbn}
          </div>

          {/* TOTAL */}
          <input
            type="number"
            className={`form-control mb-2 ${
              formik.touched.totalCopies && formik.errors.totalCopies ? "is-invalid" : ""
            }`}
            placeholder="Total Copies"
            {...formik.getFieldProps("totalCopies")}
          />
          <div className="invalid-feedback">
            {formik.errors.totalCopies}
          </div>

          {/* AVAILABLE */}
          <input
            type="number"
            className={`form-control mb-2 ${
              formik.touched.availableCopies && formik.errors.availableCopies ? "is-invalid" : ""
            }`}
            placeholder="Available Copies"
            {...formik.getFieldProps("availableCopies")}
          />
          <div className="invalid-feedback">
            {formik.errors.availableCopies}
          </div>

          {/* IMAGE */}
          <input
            className={`form-control mb-2 ${
              formik.touched.imageUrl && formik.errors.imageUrl ? "is-invalid" : ""
            }`}
            placeholder="Image URL"
            {...formik.getFieldProps("imageUrl")}
          />
          <div className="invalid-feedback">
            {formik.errors.imageUrl}
          </div>

          {/* DESCRIPTION */}
          <textarea
            className="form-control mb-3"
            placeholder="Description"
            {...formik.getFieldProps("description")}
          />

          <button type="submit" className="btn btn-warning w-100">
            Update Book
          </button>

        </form>

      </div>
    </div>

  );

}

export default UpdateBookPage;