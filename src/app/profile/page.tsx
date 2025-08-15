import { ProfileDetails } from "@/components/profile-details";

export default function ProfilePage() {
    return (
        <div className="container mx-auto p-6">
            <h1 className="text-3xl font-bold text-gray-800 mb-6">โปรไฟล์ของฉัน</h1>
            <ProfileDetails />
        </div>
    );
}
