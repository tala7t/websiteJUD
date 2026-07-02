/* eslint-disable react-hooks/purity */
import { useTranslation } from "react-i18next";
import "./FormApply.css";
import { useData } from "../../context/StateData";
import { useState } from "react";
import axios from "axios";
import toast from "react-hot-toast";

const FormApply = () => {
  const { t } = useTranslation();
  const { setApply, selectedProgram} = useData();

  const [loading, setLoading] = useState(false);
  const [fileKey, setFileKey] = useState(Date.now());

 const [formData, setFormData] = useState({
  full_name: "", 
  email: "",
  national_id: "",
  form_file: null,
});

const resetForm = () => {
  setFormData({
    full_name: "",
    email: "",
    national_id: "",
    form_file: null,
  });
  setFileKey(Date.now());
};


  

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!selectedProgram) {
      toast.error(t("Please select a program"));
      return;
    }

    try {
      setLoading(true);

      const applicationData = new FormData();

      applicationData.append("full_name", formData.full_name);
      applicationData.append("email", formData.email);
      applicationData.append("national_id", formData.national_id);
      applicationData.append("program", selectedProgram); // سيتم إرسال القيمة 1 هنا

      if (formData.form_file) {
        applicationData.append("form_file", formData.form_file);
      }

      await axios.post(
        "http://127.0.0.1:8000/api/v1/admissions/applications/",
        applicationData
      );

      toast.success(t("Application submitted successfully"));

      resetForm();
      setApply(false);
    } catch (error) {
      console.error(error.response?.data || error.message);

      const apiErrors = error.response?.data;

      if (apiErrors?.email) {
        toast.error(apiErrors.email[0]);
      } else if (apiErrors?.national_id) {
        toast.error(apiErrors.national_id[0]);
      } else if (apiErrors?.detail) {
        toast.error(apiErrors.detail);
      } else {
        toast.error(t("Failed to submit application"));
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="form-overlay">
      <div className="form-container">
        <header className="form-header">
          <h2 className="form-title">{t("title")}</h2>
          <p className="form-description">{t("description")}</p>
        </header>

        <form onSubmit={handleSubmit}>
          <input
            type="text"
            placeholder={t("Full Name")}
            className="form-input"
            value={formData.full_name}
            onChange={(e) =>
              setFormData({ ...formData, full_name: e.target.value })
            }
            required
          />

          <input
            type="email"
            placeholder={t("Email")}
            className="form-input"
            value={formData.email}
            onChange={(e) =>
              setFormData({ ...formData, email: e.target.value })
            }
            required
          />

          <input
            type="text"
            placeholder={t("National ID")}
            className="form-input"
            value={formData.national_id}
            onChange={(e) =>
              setFormData({ ...formData, national_id: e.target.value })
            }
            required
          />

          <input
            key={fileKey}
            type="file"
            className="form-file"
            accept=".pdf,.doc,.docx,.jpg,.jpeg,.png"
            onChange={(e) =>
              setFormData({
                ...formData,
                form_file: e.target.files?.[0] || null,
              })
            }
          />

          <div className="form-actions">
            <button
              type="button"
              className="form-cancel"
              onClick={() => setApply(false)}
              disabled={loading}
            >
              {t("cancel")}
            </button>

            <button
              type="submit"
              className="form-submit"
              disabled={loading}
            >
              {loading ? t("Sending...") : t("submit")}
            </button>
          </div>
        </form>
      </div>
    </section>
  );
};

export default FormApply;