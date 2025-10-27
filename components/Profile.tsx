import React, { useState, useRef, useEffect } from 'react';
import type { User } from '../types';

interface ProfileProps {
    user: User;
    setUser: React.Dispatch<React.SetStateAction<User>>;
}

export const Profile: React.FC<ProfileProps> = ({ user, setUser }) => {
    const [fullName, setFullName] = useState(user.fullName);
    const [profilePic, setProfilePic] = useState(user.profilePic);
    const fileInputRef = useRef<HTMLInputElement>(null);

    const [currentPassword, setCurrentPassword] = useState('');
    const [newPassword, setNewPassword] = useState('');
    const [confirmPassword, setConfirmPassword] = useState('');
    const [updateSuccess, setUpdateSuccess] = useState(false);

    useEffect(() => {
        setFullName(user.fullName);
        setProfilePic(user.profilePic);
    }, [user]);

    const handleProfilePicUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
        const file = event.target.files?.[0];
        if (file) {
            const reader = new FileReader();
            reader.onload = (e) => {
                setProfilePic(e.target?.result as string);
            };
            reader.readAsDataURL(file);
        }
    };
    
    const handleUpdateDetails = (e: React.FormEvent) => {
        e.preventDefault();
        setUser(prevUser => ({
            ...prevUser,
            fullName: fullName,
            profilePic: profilePic,
        }));
        setUpdateSuccess(true);
        setTimeout(() => setUpdateSuccess(false), 3000);
    };
    
    const handleChangePassword = (e: React.FormEvent) => {
        e.preventDefault();
        if (newPassword !== confirmPassword) {
            alert("New passwords do not match.");
            return;
        }
        if(!currentPassword || !newPassword){
            alert("Please fill all password fields.");
            return;
        }
        alert('Password changed successfully!');
        setCurrentPassword('');
        setNewPassword('');
        setConfirmPassword('');
    };

    return (
        <div className="py-16 bg-base-200 dark:bg-dark-base-200 animate-fade-in-up">
            <div className="container mx-auto px-4 sm:px-6 lg:px-8">
                <div className="text-center max-w-3xl mx-auto mb-12">
                    <h1 className="text-4xl font-extrabold text-primary dark:text-primary-light">My Profile</h1>
                    <p className="mt-4 text-lg text-base-content/80 dark:text-dark-base-content/80">
                        Manage your account settings and personal information.
                    </p>
                </div>

                <div className="max-w-4xl mx-auto">
                    <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                        {/* Left Column: Profile Picture */}
                        <div className="lg:col-span-1">
                            <div className="bg-base-100 dark:bg-dark-base-100 rounded-2xl shadow-xl p-6 text-center">
                                <h2 className="text-xl font-bold mb-4">Profile Picture</h2>
                                <img src={profilePic} alt="Profile" className="w-32 h-32 rounded-full mx-auto mb-4 border-4 border-primary/20 object-cover" />
                                <input
                                    type="file"
                                    accept="image/*"
                                    ref={fileInputRef}
                                    onChange={handleProfilePicUpload}
                                    className="hidden"
                                />
                                <button 
                                    onClick={() => fileInputRef.current?.click()}
                                    className="w-full px-4 py-2 font-semibold text-primary bg-primary/10 hover:bg-primary/20 rounded-lg transition-colors"
                                >
                                    Upload New Photo
                                </button>
                            </div>
                        </div>

                        {/* Right Column: Forms */}
                        <div className="lg:col-span-2 space-y-8">
                            {/* User Details Form */}
                            <form onSubmit={handleUpdateDetails} className="bg-base-100 dark:bg-dark-base-100 rounded-2xl shadow-xl p-8">
                                <h2 className="text-xl font-bold mb-6">Personal Details</h2>
                                <div className="space-y-4">
                                    <div>
                                        <label htmlFor="fullName" className="block text-sm font-medium mb-1">Full Name</label>
                                        <input
                                            type="text"
                                            id="fullName"
                                            value={fullName}
                                            onChange={(e) => setFullName(e.target.value)}
                                            className="w-full p-3 border border-base-300 dark:border-dark-base-300 rounded-lg bg-base-200 dark:bg-dark-base-200 focus:ring-2 focus:ring-primary focus:outline-none transition"
                                        />
                                    </div>
                                    <div>
                                        <label htmlFor="email" className="block text-sm font-medium mb-1">Email Address</label>
                                        <input
                                            type="email"
                                            id="email"
                                            value={user.email}
                                            readOnly
                                            className="w-full p-3 border border-base-300 dark:border-dark-base-300 rounded-lg bg-base-200/50 dark:bg-dark-base-200/50 cursor-not-allowed"
                                        />
                                    </div>
                                    <div className="flex justify-between items-center">
                                        {updateSuccess && <p className="text-green-600 text-sm">Profile updated successfully!</p>}
                                        <button type="submit" className="px-6 py-2 font-semibold text-white bg-primary rounded-lg shadow hover:bg-primary-dark transition-all ml-auto">
                                            Save Changes
                                        </button>
                                    </div>
                                </div>
                            </form>

                            {/* Change Password Form */}
                            <form onSubmit={handleChangePassword} className="bg-base-100 dark:bg-dark-base-100 rounded-2xl shadow-xl p-8">
                                <h2 className="text-xl font-bold mb-6">Change Password</h2>
                                <div className="space-y-4">
                                    <div>
                                        <label htmlFor="currentPassword"className="block text-sm font-medium mb-1">Current Password</label>
                                        <input
                                            type="password"
                                            id="currentPassword"
                                            value={currentPassword}
                                            onChange={e => setCurrentPassword(e.target.value)}
                                            className="w-full p-3 border border-base-300 dark:border-dark-base-300 rounded-lg bg-base-200 dark:bg-dark-base-200 focus:ring-2 focus:ring-primary focus:outline-none transition"
                                        />
                                    </div>
                                    <div>
                                        <label htmlFor="newPassword"className="block text-sm font-medium mb-1">New Password</label>
                                        <input
                                            type="password"
                                            id="newPassword"
                                            value={newPassword}
                                            onChange={e => setNewPassword(e.target.value)}
                                            className="w-full p-3 border border-base-300 dark:border-dark-base-300 rounded-lg bg-base-200 dark:bg-dark-base-200 focus:ring-2 focus:ring-primary focus:outline-none transition"
                                        />
                                    </div>
                                    <div>
                                        <label htmlFor="confirmPassword"className="block text-sm font-medium mb-1">Confirm New Password</label>
                                        <input
                                            type="password"
                                            id="confirmPassword"
                                            value={confirmPassword}
                                            onChange={e => setConfirmPassword(e.target.value)}
                                            className="w-full p-3 border border-base-300 dark:border-dark-base-300 rounded-lg bg-base-200 dark:bg-dark-base-200 focus:ring-2 focus:ring-primary focus:outline-none transition"
                                        />
                                    </div>
                                    <div className="text-right">
                                        <button type="submit" className="px-6 py-2 font-semibold text-white bg-primary rounded-lg shadow hover:bg-primary-dark transition-all">
                                            Change Password
                                        </button>
                                    </div>
                                </div>
                            </form>
                        </div>
                    </div>

                    {/* Past Interview Sessions */}
                    <div className="mt-8 bg-base-100 dark:bg-dark-base-100 rounded-2xl shadow-xl p-8">
                        <h2 className="text-2xl font-bold mb-6">Past Interview Sessions</h2>
                        {user.pastInterviews.length > 0 ? (
                            <ul className="space-y-4">
                                {user.pastInterviews.map(session => (
                                    <li key={session.id} className="flex flex-col sm:flex-row sm:justify-between sm:items-center p-4 bg-base-200 dark:bg-dark-base-200 rounded-lg">
                                        <div>
                                            <p className="font-semibold text-lg">{session.jobRole}</p>
                                            <p className="text-sm text-base-content/70 dark:text-dark-base-content/70">
                                                {new Date(session.date).toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric', timeZone: 'UTC' })}
                                            </p>
                                        </div>
                                        <button className="mt-2 sm:mt-0 text-sm font-semibold text-primary dark:text-primary-light hover:underline self-start sm:self-center">
                                            View Transcript
                                        </button>
                                    </li>
                                ))}
                            </ul>
                        ) : (
                            <p className="text-base-content/70 dark:text-dark-base-content/70">You have no past interview sessions. Start one from the AI Tools section!</p>
                        )}
                    </div>

                </div>
            </div>
        </div>
    );
};