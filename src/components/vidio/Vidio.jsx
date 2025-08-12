import styled from './vidio.module.css'
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faDownload } from '@fortawesome/free-solid-svg-icons';


const Video = (props) => {
    const handleDownload = () => {
        const videoUrl = "https://www.w3schools.com/html/mov_bbb.mp4"; // لینک واقعی ویدیو

        const link = document.createElement("a");
        link.href = videoUrl;
        link.setAttribute("download", "sample_video.mp4"); // تنظیم نام فایل
        link.setAttribute("target", "_blank"); // باز کردن در تب جدید (برای اطمینان از دانلود)
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);}
    return (
        <div className={styled.wrapper}>
            <h2 className={styled.vidiotitle}>{props.vidio.title}</h2>
            <button onClick={handleDownload} className={styled.button}>
            <FontAwesomeIcon icon={faDownload}  size="3x" style={ {color: '#63E6BE',}} className={styled.icon} />
            </button>
        </div>
    );
}

export default Video;