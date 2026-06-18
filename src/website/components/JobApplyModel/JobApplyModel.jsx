import { useState } from "react";
import { useTranslation } from "react-i18next";
import './JobApplyModel.css';
import { useData } from "../../context/StateData";
import axios from "axios";
import toast from "react-hot-toast";

const JobApplyModel = ({ job }) => {
    const { t } = useTranslation();
    const { setSelectedJob } = useData();
    const [loading, setLoading] = useState(false);
    
    const [formData, setFormData] = useState({
        name: "",
        email: "",
        cv: null
    });

    if (!job) return null;

    const handleClose = () => {
        setSelectedJob(null); 
    };

    const handleSubmit = async (e) => {
        if (e) e.preventDefault();

        if (!formData.name.trim() || !formData.email.trim() || !formData.cv) {
            toast.error(t("fill_all_fields_error") || "الرجاء ملء جميع الحقول ورفع السيرة الذاتية");
            return;
        }

        setLoading(true);

        const dataToSend = new FormData();
        dataToSend.append("applicant_name", formData.name);  
        dataToSend.append("applicant_email", formData.email); 
        dataToSend.append("cv", formData.cv);
        dataToSend.append("job", job.id);                   

        try {
            const response = await axios.post(` https://greedy-bagged-ozone.ngrok-free.dev/api/v1/careers/applications/`, dataToSend, {
                headers: {
                    'Content-Type': 'multipart/form-data' 
                }
            });

            if (response.status === 200 || response.status === 201) {
                toast.success(t("submit_success_message") || "تم تقديم طلبك بنجاح!");
                setFormData({ name: "", email: "", cv: null });
                handleClose(); 
            }
        } catch (error) {
            console.error("Error submitting application:", error);
            
            if (error.response) {
                console.log("Server Error Data:", error.response.data);
            }

            const serverMessage = error.response?.data?.message || 
                                  error.response?.data?.error || 
                                  (t("submit_error_message") || "حدث خطأ ما أثناء إرسال البيانات.");
            toast.error(`${t("submission_failed") || "فشل التقديم"}: ${JSON.stringify(serverMessage)}`);
        } finally {
            setLoading(false);
        }
    };

    return (
        <>
            <div className="overlay" dir={t("dir") || "rtl"}>
                <div className="modal">
                    <h2 className="modal-title">
                        {t("apply_for")} {job.title}
                    </h2> 

                    <p className="modal-text">
                        {t("job")}: {job.title} 
                    </p>

                    <input
                        type="text"
                        placeholder={t("applicant_name_placeholder") || t("applicant_name")}
                        className="input"
                        value={formData.name} 
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    />

                    <input
                        type="email"
                        placeholder={t("applicant_email_placeholder") || t("applicant_email")}
                        className="input"
                        value={formData.email} 
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    />

                    <input
                        type="file"
                        className="input"
                        accept=".pdf,.doc,.docx" 
                        onChange={(e) => setFormData({ ...formData, cv: e.target.files[0] })}
                    />

                    <div className="modal-actions">
                        <button
                            className="btn-primary"
                            onClick={handleSubmit}
                            disabled={loading}
                        >
                            {loading ? (t("sending") || "جاري الإرسال...") : (t("submit") || "إرسال")}
                        </button>

                        <button
                            className="btn-secondary"
                            onClick={handleClose}
                            disabled={loading}
                        >
                            {t("cancel") || "إلغاء"}
                        </button>
                    </div>
                </div>
            </div>
        </>
    );
}

export default JobApplyModel;