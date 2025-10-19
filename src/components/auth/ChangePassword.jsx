import React, { useState, useContext } from "react";
import { changePasswordApi } from "../utils/ApiFunctions"
import { AuthContext } from "./AuthProvider";
import { useNavigate } from "react-router-dom";

const ChangePassword = () => {
    const auth = useContext(AuthContext);
    const navigate = useNavigate();
    
    // Lấy email từ localStorage hoặc AuthContext nếu đã lưu
    const userEmail = auth.userEmail || localStorage.getItem("userId"); 

    const [passwordData, setPasswordData] = useState({
        password: "",
        newPassword: "",
        confirmNewPassword: ""
    });
    const [message, setMessage] = useState("");
    const [errorMessage, setErrorMessage] = useState("");

    const handleInputChange = (e) => {
        setErrorMessage("");
        setMessage("");
        setPasswordData({ ...passwordData, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        if (passwordData.newPassword !== passwordData.confirmNewPassword) {
            setErrorMessage("Mật khẩu mới và xác nhận mật khẩu không khớp.");
            return;
        }

        if (!userEmail) {
            setErrorMessage("Không tìm thấy thông tin email. Vui lòng đăng nhập lại.");
            return;
        }

        try {
            // Gọi API đổi mật khẩu
            const result = await changePasswordApi(
                userEmail, 
                passwordData.password, 
                passwordData.newPassword
            );
            
            setMessage(result || "Đổi mật khẩu thành công!");
            setErrorMessage("");
            
            // Có thể buộc người dùng đăng xuất sau khi đổi mật khẩu để xác thực lại
            setTimeout(() => {
                auth.handleLogout();
                navigate("/login", { state: { message: "Mật khẩu đã được đổi. Vui lòng đăng nhập lại." } });
            }, 3000);

        } catch (error) {
            setErrorMessage(error.message);
        }
    };

    return (
        <section className="container col-6 mt-5 mb-5">
            <h2 className="text-center">Change Password</h2>
            <form onSubmit={handleSubmit} className="card p-4 shadow">
                {errorMessage && <p className="alert alert-danger">{errorMessage}</p>}
                {message && <p className="alert alert-success">{message}</p>}

                <div className="mb-3">
                    <label htmlFor="password" className="form-label">Current password</label>
                    <input
                        type="password"
                        className="form-control"
                        id="password"
                        name="password"
                        value={passwordData.password}
                        onChange={handleInputChange}
                        required
                    />
                </div>
                
                <div className="mb-3">
                    <label htmlFor="newPassword" className="form-label">New password</label>
                    <input
                        type="password"
                        className="form-control"
                        id="newPassword"
                        name="newPassword"
                        value={passwordData.newPassword}
                        onChange={handleInputChange}
                        required
                    />
                </div>
                
                <div className="mb-3">
                    <label htmlFor="confirmNewPassword" className="form-label">Confirm new password</label>
                    <input
                        type="password"
                        className="form-control"
                        id="confirmNewPassword"
                        name="confirmNewPassword"
                        value={passwordData.confirmNewPassword}
                        onChange={handleInputChange}
                        required
                    />
                </div>

                <div className="d-grid gap-2">
                    <button type="submit" className="btn btn-hotel">
                        Cập nhật Mật Khẩu
                    </button>
                </div>
            </form>
        </section>
    );
};

export default ChangePassword;