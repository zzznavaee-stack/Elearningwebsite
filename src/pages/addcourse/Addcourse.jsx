import React, { useState } from 'react';
import styles from './addcourse.module.css';

function Addcourse() {
    const [title, setTitle] = useState("");
    const [description, setDescription] = useState("");
    const [price, setPrice] = useState("");
    const [file, setFile] = useState(null);
    const [error, setError] = useState("");
    const [success, setSuccess] = useState("");

    const handleFileChange = (event) => {
        setFile(event.target.files[0]);
        console.log(file);
    };

    const handleSubmit = async (event) => {
        event.preventDefault();
        setError(""); // Clear any previous errors
        setSuccess(""); // Clear success message

        if (!title || !description || !price || !file) {
            setError("لطفا تمام فیلدها را پر کنید.");
            return;
        }

        const formData = new FormData();
        formData.append("title", title);
        formData.append("description", description);
        formData.append("price", price);
        formData.append("image", file);

        try {
            const response = await fetch("http://localhost:5029/api/Courses", {
                method: "POST",
                body: formData,
            });

            if (!response.ok) {
                const errorData = await response.json();
                throw new Error(errorData.message || "خطا در ارسال درخواست");
            }

            const data = await response.json();
            setSuccess("کورس با موفقیت ایجاد شد!");
        } catch (error) {
            setError("مشکلی در ارتباط با سرور پیش آمد: " + error.message);
        }
    };

    return (
        <div className={styles.createCourse}>
            <h2 className={styles.title}>ایجاد کورس جدید</h2>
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

                <div>
                    <label htmlFor="file" className={styles.label}>
                        آپلود فایل:
                    </label>
                    <input
                        type="file"
                        id="file"
                        onChange={handleFileChange}
                        required
                        className={styles.input}
                    />
                </div>

                <button type="submit" className={styles.button}>
                    ارسال کورس
                </button>
            </form>

            {error && <p className={styles.error}>{error}</p>}
            {success && <p className={styles.success}>{success}</p>}
        </div>
    );
}

export default Addcourse;
