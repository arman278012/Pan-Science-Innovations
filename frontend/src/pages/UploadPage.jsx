import Header from "../components/common/Header";
import FileUploader from "../components/upload/FileUploader"

export default function UploadPage() {
    return (
        <>
            <Header />
            <div className="p-8 max-w-3xl mx-auto">
                <h2 className="text-2xl font-bold mb-4">Upload Files</h2>
                <FileUploader />
            </div>
        </>
    );
}