import React, { useMemo, useState } from "react";
import { Users, ShieldCheck, KeyRound, Search, UserCheck } from "lucide-react";
import { translations } from "./translations";

const DEFAULT_ACCOUNTS = [
  {
    id: 1,
    username: "admin",
    name: "Trần Hà Anh",
    role: "admin",
    department: "Quản trị hệ thống",
    departmentEn: "System Administration",
    active: true
  },
  {
    id: 2,
    username: "bangiamhieu",
    name: "Cô Phạm Thị Thuận",
    role: "principal",
    department: "Hiệu Trưởng",
    departmentEn: "Principal",
    active: true
  },
  {
    id: 3,
    username: "giaovien",
    name: "Cô Trần Thị Lan",
    role: "teacher",
    department: "Giáo viên Tin học - STEM",
    departmentEn: "Computer Science & STEM Teacher",
    active: true
  },
  {
    id: 4,
    username: "quanli",
    name: "Mai Hồng Loan",
    role: "manager",
    department: "Quản lí Phòng STEM",
    departmentEn: "STEM Lab Manager",
    active: true
  },
  {
    id: 5,
    username: "hocsinh",
    name: "Trần Hà Anh",
    role: "student",
    department: "Lớp 11 Tin",
    departmentEn: "Class 11 CS",
    active: true
  },
  {
    id: 6,
    username: "khach",
    name: "Bông",
    role: "guest",
    department: "Khách tham quan",
    departmentEn: "Visitor / Guest",
    active: true
  }
];

export default function AccountsPage({ lang = "vi", currentUser }) {
  const isEn = lang === "en";
  const tr = translations[lang]?.roles || translations.vi.roles;
  const [search, setSearch] = useState("");
  const [roleFilter, setRoleFilter] = useState("all");

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return DEFAULT_ACCOUNTS.filter((acc) => {
      const matchRole = roleFilter === "all" || acc.role === roleFilter;
      const dept = isEn ? acc.departmentEn : acc.department;
      const matchSearch =
        !q ||
        acc.username.toLowerCase().includes(q) ||
        acc.name.toLowerCase().includes(q) ||
        (dept && dept.toLowerCase().includes(q)) ||
        (tr[acc.role] && tr[acc.role].toLowerCase().includes(q));
      return matchRole && matchSearch;
    });
  }, [search, roleFilter, lang, isEn, tr]);

  return (
    <>
      <div className="page-heading">
        <div>
          <div className="eyebrow">{isEn ? "ACCESS & ROLES" : "PHÂN QUYỀN & TÀI KHOẢN"}</div>
          <h1>{isEn ? "Account Management" : "Quản lý tài khoản"}</h1>
          <p>
            {isEn
              ? "Overview of system roles and accounts secured in Supabase PostgreSQL."
              : "Danh sách vai trò và tài khoản hệ thống được xác thực trên cơ sở dữ liệu."}
          </p>
        </div>
      </div>

      <section className="panel">
        <div className="panel-head">
          <div>
            <h3>
              <Users size={17} style={{ verticalAlign: "middle", marginRight: "6px" }} />
              {isEn ? `System Accounts (${filtered.length})` : `Danh sách tài khoản (${filtered.length})`}
            </h3>
            <p>
              {isEn
                ? "Passwords are hashed with scrypt on the backend; only admin can switch across roles."
                : "Mật khẩu được băm scrypt ở máy chủ; chỉ tài khoản quản trị viên mới có quyền đổi sang vai trò khác."}
            </p>
          </div>

          <div className="filter-bar" style={{ margin: 0 }}>
            <div style={{ position: "relative", display: "flex", alignItems: "center" }}>
              <Search size={14} style={{ position: "absolute", left: "10px", color: "#8a98a8" }} />
              <input
                className="search-input"
                style={{ paddingLeft: "30px", width: "210px" }}
                placeholder={isEn ? "Search name, username..." : "Tìm tên, tài khoản..."}
                value={search}
                onChange={(e) => setSearch(e.target.value)}
              />
            </div>
            <select
              className="filter-select"
              value={roleFilter}
              onChange={(e) => setRoleFilter(e.target.value)}
            >
              <option value="all">{isEn ? "All roles" : "Tất cả vai trò"}</option>
              {Object.entries(tr).map(([key, label]) => (
                <option key={key} value={key}>
                  {label}
                </option>
              ))}
            </select>
          </div>
        </div>

        <div className="table-wrap">
          <table>
            <thead>
              <tr>
                <th>{isEn ? "Username" : "Tên đăng nhập"}</th>
                <th>{isEn ? "Full Name" : "Họ và tên"}</th>
                <th>{isEn ? "Role" : "Vai trò"}</th>
                <th>{isEn ? "Department / Class" : "Đơn vị / Lớp"}</th>
                <th>{isEn ? "Security" : "Bảo mật"}</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map((acc) => {
                const isCurrent = currentUser?.role === acc.role || currentUser?.username === acc.username;
                return (
                  <tr key={acc.id}>
                    <td>
                      <span className="code-pill">{acc.username}</span>
                    </td>
                    <td>
                      <b>{acc.name}</b>
                      {isCurrent && (
                        <span className="status-pill approved" style={{ marginLeft: "8px", fontSize: "9px" }}>
                          <UserCheck size={10} style={{ marginRight: "3px" }} />
                          {isEn ? "Active" : "Đang dùng"}
                        </span>
                      )}
                    </td>
                    <td>
                      <span className="status-pill pending">{tr[acc.role] || acc.role}</span>
                    </td>
                    <td>{isEn ? acc.departmentEn : acc.department}</td>
                    <td>
                      <span style={{ display: "inline-flex", alignItems: "center", gap: "4px", fontSize: "10px", color: "#168e7e" }}>
                        <KeyRound size={12} /> scrypt
                      </span>
                    </td>
                  </tr>
                );
              })}
              {!filtered.length && (
                <tr>
                  <td colSpan={5} style={{ textAlign: "center", padding: "32px", color: "#8a98a8" }}>
                    {isEn ? "No matching accounts found." : "Không tìm thấy tài khoản phù hợp."}
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        <div className="info-callout" style={{ marginTop: "16px" }}>
          <ShieldCheck size={16} style={{ verticalAlign: "middle", marginRight: "6px" }} />
          {isEn
            ? "Account passwords and role permissions are enforced by the backend API and Supabase users table."
            : "Mật khẩu đăng nhập và quyền truy cập từng API được kiểm soát bởi máy chủ backend và bảng users trên Supabase."}
        </div>
      </section>
    </>
  );
}