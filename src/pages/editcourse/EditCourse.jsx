import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import styles from './editcourse.module.css';

function EditCourse() {
    const { id } = useParams(); // برای گرفتن id از url
    const navigate = useNavigate(); // برای هدایت به صفحه دیگر بعد از ارسال موفقیت‌آمیز
    const [title, setTitle] = useState("");
    const [description, setDescription] = useState("");
    const [price, setPrice] = useState("");
    const [error, setError] = useState("");
    const [success, setSuccess] = useState("");

    // بارگذاری داده‌های کورس هنگام باز شدن صفحه
    useEffect(() => {
        const fetchCourseData = async () => {
            try {
                const response = await fetch(`http://localhost:5029/api/Courses/${id}`);
                if (!response.ok) {
                    throw new Error("خطا در بارگذاری کورس");
                }
                const data = await response.json();
                setTitle(data.title);
                setDescription(data.description);
                setPrice(data.price);
            } catch (error) {
                setError("مشکلی در بارگذاری داده‌ها پیش آمد: " + error.message);
            }
        };

        fetchCourseData();
    }, [id]);

    const handleSubmit = async (event) => {
        event.preventDefault();
        setError("");
        setSuccess("");

        const courseData = {
            title: title,
            description: description,
            price: price,
        };

        // ارسال داده‌ها به صورت JSON به سرور
        try {
            const response = await fetch(`http://localhost:5029/api/Courses/${id}`, {
                method: "PUT",
                headers: {
                    "Content-Type": "application/json", // ارسال داده‌ها به‌صورت JSON
                },
                body: JSON.stringify(courseData), // ارسال داده‌های JSON
            });

            if (!response.ok) {
                const errorData = await response.json();
                throw new Error(errorData.message || "خطا در ارسال درخواست");
                console.log(response);
                console.log(errorData);
            }

            setSuccess("کورس با موفقیت ویرایش شد!");
            // بعد از موفقیت، به صفحه لیست کورس‌ها هدایت می‌کنیم
            navigate("/courses");
        } catch (error) {
            setError("مشکلی در ارتباط با سرور پیش آمد: " + error.message);
        }
    };

    return (
        <div className={styles.editCourse}>
            <h2 className={styles.title}>ویرایش کورس</h2>
            <form onSubmit={handleSubmit}>
                <div>
                    <label htmlFor="title" className={styles.label}>
                        عنوان کورس:
                    </label>
                    <input
                        type="text"
                        id="title"
                        value={title}
                        onChange={(e) => setTitle(e.target.value)}
                        placeholder="عنوان کورس را وارد کنید"
                        required
                        className={styles.input}
                    />
                </div>

                <div>
                    <label htmlFor="description" className={styles.label}>
                        توضیحات:
                    </label>
                    <textarea
                        id="description"
                        value={description}
                        onChange={(e) => setDescription(e.target.value)}
                        placeholder="توضیحات کورس را وارد کنید"
                        required
                        className={`${styles.input} ${styles.textarea}`}
                    />
                </div>

                <div>
                    <label htmlFor="price" className={styles.label}>
                        قیمت کورس:
                    </label>
                    <input
                        type="text"
                        id="price"
                        value={price}
                        onChange={(e) => setPrice(e.target.value)}
                        placeholder="قیمت کورس را وارد کنید"
                        required
                        className={styles.input}
                    />
                </div>

                <button type="submit" className={styles.button}>
                    ویرایش کورس
                </button>
            </form>

            {error && <p className={styles.error}>{error}</p>}
            {success && <p className={styles.success}>{success}</p>}
        </div>
    );
}

export default EditCourse;
