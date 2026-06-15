"use client";

import { useState, useEffect, useMemo } from "react";
import {
  Modal,
  Select,
  Spin,
  Switch,
  Drawer,
  Input,
  message as antdMessage,
} from "antd"; // Renamed message to antdMessage to avoid conflict
import { MdDelete } from "react-icons/md";
import { IoMdEye } from "react-icons/io";
import { BiSolidEdit } from "react-icons/bi";
import { FaCopy, FaSearch } from "react-icons/fa";

// Import react-toastify
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

import styles from "./Users.module.css";
import apiClient from "../config/apiClient";
import Swal from "sweetalert2";

const ITEMS_PER_PAGE = 10;

const Users = () => {
  const [selectedValue, setSelectedValue] = useState("");
  const [inputData, setInputData] = useState({});
  const [tableData, setTableData] = useState([]);
  const [entityData, setEntityData] = useState([]);
  const [permissionData, setPermissionData] = useState([]);
  const [editMode, setEditMode] = useState(null);
  const [roles, setRoles] = useState([]);
  const [designations, setDesignations] = useState([]);
  const [titles, setTitles] = useState([]);
  const [genders, setGenders] = useState([]);
  const [departments, setDepartments] = useState([]);
  const [drawerVisible, setDrawerVisible] = useState(false);
  const [selectedUser, setSelectedUser] = useState(null);
  const [userToDelete, setUserToDelete] = useState(null);
  const [isModalVisible, setIsModalVisible] = useState(false);
  const [isModalVisibleSession, setIsModalVisibleSession] = useState(false);
  const [loading, setLoading] = useState(false);
  const [selectedItem, setSelectedItem] = useState(null);
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedRoleFilter, setSelectedRoleFilter] = useState("");
  const [currentPage, setCurrentPage] = useState(1);

  const configOptions = [
    { value: "entity-types", label: "Entity Name", icon: "🏢" },
    { value: "roles_permissions", label: "Roles & Permissions", icon: "🔐" },
    { value: "roles", label: "Roles", icon: "👥" },
    { value: "departments", label: "Departments", icon: "🏫" },
    { value: "sessions", label: "Sessions", icon: "🕒" },
    { value: "genders", label: "Genders", icon: "⚧️" },
    { value: "title", label: "Title", icon: "📝" },
    { value: "designation", label: "Designation", icon: "🏅" },
    { value: "user_create", label: "Create User", icon: "👤" },
  ];

  const apiUrls = {
    "entity-types": "entity-types/",
    roles_permissions: "roles_permissions/",
    roles: "roles/",
    departments: "departments/",
    sessions: "sessions/",
    genders: "genders/",
    title: "title/",
    designation: "designation/",
    user_create: "user_create/",
    user_table: "user_table/",
    current_session: "current_session/",
  };

  useEffect(() => {
    setInputData({});
    setCurrentPage(1);
    setSearchTerm("");
    setSelectedRoleFilter("");
    if (selectedValue === "roles_permissions" || selectedValue === "roles") {
      fetchEntityData();
      fetchPermissionData();
    }
  }, [selectedValue]);

  useEffect(() => {
    if (selectedValue === "user_create") {
      fetchRoles();
      fetchDesignations();
      fetchTitles();
      fetchGenders();
      fetchDepartments();
    }
  }, [selectedValue]);

  const fetchRoles = async () => {
    setLoading(true);
    try {
      const response = await apiClient.get(apiUrls["roles"]);
      setRoles(response.data);
    } catch (error) {
      console.error("Error fetching roles:", error);
      toast.error("Failed to fetch roles.");
    } finally {
      setLoading(false);
    }
  };
  const fetchDesignations = async () => {
    setLoading(true);
    try {
      const response = await apiClient.get(apiUrls["designation"]);
      setDesignations(response.data);
    } catch (error) {
      console.error("Error fetching designations:", error);
      toast.error("Failed to fetch designations.");
    } finally {
      setLoading(false);
    }
  };
  const fetchTitles = async () => {
    setLoading(true);
    try {
      const response = await apiClient.get(apiUrls["title"]);
      setTitles(response.data);
    } catch (error) {
      console.error("Error fetching titles:", error);
      toast.error("Failed to fetch titles.");
    } finally {
      setLoading(false);
    }
  };
  const fetchGenders = async () => {
    setLoading(true);
    try {
      const response = await apiClient.get(apiUrls["genders"]);
      setGenders(response.data);
    } catch (error) {
      console.error("Error fetching genders:", error);
      toast.error("Failed to fetch genders.");
    } finally {
      setLoading(false);
    }
  };
  const fetchDepartments = async () => {
    setLoading(true);
    try {
      const response = await apiClient.get(apiUrls["departments"]);
      setDepartments(response.data);
    } catch (error) {
      console.error("Error fetching departments:", error);
      toast.error("Failed to fetch departments.");
    } finally {
      setLoading(false);
    }
  };
  const fetchEntityData = async () => {
    setLoading(true);
    try {
      const response = await apiClient.get(apiUrls["entity-types"]);
      setEntityData(response.data);
    } catch (error) {
      console.error("Error fetching entity data:", error);
      toast.error("Failed to fetch entity data.");
    } finally {
      setLoading(false);
    }
  };
  const fetchPermissionData = async () => {
    setLoading(true);
    try {
      const response = await apiClient.get(apiUrls["roles_permissions"]);
      setPermissionData(response.data);
    } catch (error) {
      console.error("Error fetching permission data:", error);
      toast.error("Failed to fetch permission data.");
    } finally {
      setLoading(false);
    }
  };

  const postCoordinator = async () => {
    try {
      const response = await apiClient.post("sync-active-coordinators/");
      if (response.status === 200) {
        Swal.fire({
          icon: "success",
          title: `${response?.data?.message}`,
          text: `${response?.data?.updated_emails}`,
        });
      }
    } catch (error) {
      console.log(error);
      Swal.fire({
        icon: "error",
        title: "Error",
        text: "Failed to sync coordinators.",
      });
    }
  };

  const handleCopy = (textToCopy, fieldName) => {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard
        .writeText(textToCopy)
        .then(() => {
          antdMessage.success(`${fieldName} copied to clipboard!`);
        })
        .catch((err) => {
          antdMessage.error(`Failed to copy ${fieldName}.`);
          console.error("Failed to copy text: ", err);
        });
    } else {
      antdMessage.warn("Clipboard API not available in this browser.");
    }
  };

  const handleCardSelect = (value) => {
    setSelectedValue(value);
    setInputData({});
    setEditMode(null);
    fetchTableData(value);
    setCurrentPage(1);
    setSearchTerm("");
    setSelectedRoleFilter("");
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setInputData({ ...inputData, [name]: value });
  };
  const handleInputChange1 = (name, value) => {
    setInputData((prevData) => ({ ...prevData, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const apiUrl = apiUrls[selectedValue];
      const payload = { ...inputData };
      if (selectedValue === "roles" && payload.roles_permissions) {
        payload.permission_id = payload.roles_permissions;
        delete payload.roles_permissions;
      }
      if (selectedValue === "user_create" && !editMode) {
        payload.status = payload.status || "active";
      }
      if (editMode !== null) {
        if (selectedValue === "user_create") {
          await handleEditUser(e);
        } else {
          await apiClient.put(`${apiUrl}${editMode}/`, payload);
          toast.success("Data updated successfully!");
        }
      } else {
        await apiClient.post(apiUrl, payload);
        toast.success("Data submitted successfully!");
      }
      fetchTableData(selectedValue);
      setEditMode(null);
      setInputData({});
    } catch (error) {
      console.error("Error submitting data:", error);
      const errorMsg =
        error.response?.data?.detail ||
        error.response?.data?.message ||
        error.message ||
        "An unknown error occurred";
      toast.error(errorMsg);
    } finally {
      setLoading(false);
    }
  };
  const handleRolesSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const apiUrl = apiUrls.roles;
      const payload = {
        role_name: inputData.role_name,
        permission_id: inputData.roles_permissions,
        status: inputData.status,
      };
      if (editMode !== null) {
        await apiClient.put(`${apiUrl}${editMode}/`, payload);
        toast.success("Role updated successfully!");
      } else {
        await apiClient.post(apiUrl, payload);
        toast.success("Role created successfully!");
      }
      fetchTableData("roles");
      setEditMode(null);
      setInputData({});
    } catch (error) {
      console.error("Error submitting role data:", error);
      const errorMsg =
        error.response?.data?.detail ||
        error.response?.data?.message ||
        error.message ||
        "An unknown error occurred";
      toast.error(errorMsg);
    } finally {
      setLoading(false);
    }
  };

  const fetchTableData = async (value) => {
    if (!apiUrls[value]) return;
    setLoading(true);
    try {
      const apiUrl = apiUrls[value];
      const response = await apiClient.get(apiUrl);
      let data = response.data;

      if (value === "user_create") {
          try {
              const localRes = await fetch("http://localhost:5005/api/clubs/credentials");
              if (localRes.ok) {
                  const localData = await localRes.json();
                  const clubsAsUsers = localData.map((club, index) => ({
                      id: `club-${index}`,
                      user_name: club.registration_name,
                      user_email: club.login_id,
                      user_mobile: "N/A",
                      user_role_name: "Club",
                      user_role: "Club",
                      department_name: club.registration_name,
                      status: "active",
                      password_display: club.password,
                      is_cordinator: "inactive",
                      username: club.login_id
                  }));
                  data = [...data, ...clubsAsUsers];
              }
          } catch (e) {
              console.error("Failed to fetch local clubs", e);
          }
      }

      setTableData(data);
      setCurrentPage(1);
    } catch (error) {
      console.error("Error fetching table data:", error);
      setTableData([]);
      toast.error(
        `Failed to fetch ${
          configOptions.find((opt) => opt.value === value)?.label || "data"
        }.`
      );
    } finally {
      setLoading(false);
    }
  };

  const handleEdit = (item) => {
    const idField = getIdFieldName();
    if (item && item[idField]) {
      setEditMode(item[idField]);
      setInputData(item);
      if (selectedValue === "user_create") {
        setInputData({
          user_role: item.user_role_id || item.user_role,
          desig_id: item.desig_id || item.designation_name,
          title_id: item.title_id || item.title_name,
          dept_id: item.dept_id || item.department_name,
          is_cordinator: item.is_cordinator,
          user_name: item.user_name,
          username: item.username,
          user_email: item.user_email,
          emp_code: item.emp_code,
          user_mobile: item.user_mobile,
          gender: item.gender_id || item.gender_name,
          status: item.status,
        });
        setEditMode(item.id);
      } else if (selectedValue === "roles") {
        setInputData({
          ...item,
          roles_permissions:
            item.permission_id || item.permissions?.map((p) => p.permission_id),
        });
      }
    } else {
      console.error(`No ${idField} found for this item or item is undefined.`);
      toast.error("Could not prepare item for editing.");
    }
  };
  const handleDelete = async (item) => {
    const idField = getIdFieldName();
    if (item && item[idField]) {
      Swal.fire({
        title: "Are you sure?",
        text: "You won't be able to revert this!",
        icon: "warning",
        showCancelButton: true,
        confirmButtonColor: "#555",
        cancelButtonColor: "#999",
        confirmButtonText: "Yes, delete it!",
      }).then(async (result) => {
        if (result.isConfirmed) {
          setLoading(true);
          try {
            const apiUrl = apiUrls[selectedValue];
            await apiClient.delete(`${apiUrl}${item[idField]}/`);
            fetchTableData(selectedValue);
            Swal.fire("Deleted!", "Your item has been deleted.", "success");
          } catch (error) {
            console.error(`Error deleting ${selectedValue}:`, error);
            const errorMsg =
              error.response?.data?.detail ||
              error.message ||
              "Failed to delete item.";
            Swal.fire("Error!", errorMsg, "error");
          } finally {
            setLoading(false);
          }
        }
      });
    } else {
      console.error(`No ${idField} found for this item or item is undefined.`);
      toast.error("Invalid ID. Could not delete the data.");
    }
  };

  const getFieldName = () => {
    switch (selectedValue) {
      case "entity-types":
        return {
          field1: "entity_name",
          field2: "status",
          extraField1: "entity_guide",
        };
      case "roles_permissions":
        return { field1: "permission_name", field2: "status" };
      case "roles":
        return { field1: "role_name", field2: "status" };
      case "departments":
        return { field1: "dept_name", field2: "dept_status" };
      case "genders":
        return { field1: "gender_name", field2: "gender_status" };
      case "title":
        return { field1: "title_name", field2: "title_status" };
      case "designation":
        return { field1: "desig_name", field2: "desig_status" };
      case "user_create":
        return { field2: "status" };
      case "sessions":
        return {
          field1: "start_year",
          field2: "end_year",
          extraField1: "start_month",
          extraField2: "end_month",
        };
      default:
        return {};
    }
  };
  const getIdFieldName = () => {
    switch (selectedValue) {
      case "entity-types":
        return "entity_id";
      case "roles_permissions":
        return "permission_id";
      case "roles":
        return "role_id";
      case "departments":
        return "dept_id";
      case "genders":
        return "gender_id";
      case "title":
        return "title_id";
      case "designation":
        return "desig_id";
      case "sessions":
        return "session_id";
      case "user_create":
        return "id";
      default:
        return "id";
    }
  };

  const { field1, field2, extraField1, extraField2 } = getFieldName();

  const showDrawer = (user) => {
    setSelectedUser(user);
    setDrawerVisible(true);
  };
  const onCloseDrawer = () => {
    setDrawerVisible(false);
    setSelectedUser(null);
  };
  const showDeleteConfirm = (userId) => {
    setUserToDelete(userId);
    setIsModalVisible(true);
  };

  const handleEditUser = async (e) => {
    if (e) e.preventDefault();
    if (editMode) {
      setLoading(true);
      const apiUrl = apiUrls["user_table"];
      try {
        const payload = { ...inputData };
        if (!payload.password) {
          delete payload.password;
        }
        await apiClient.put(`${apiUrl}${editMode}/`, payload);
        toast.success("User updated successfully!");
        fetchTableData("user_create");
        setEditMode(null);
        setInputData({});
      } catch (error) {
        console.error("Error updating user:", error);
        const errorMsg =
          error.response?.data?.detail ||
          error.response?.data?.message ||
          error.message ||
          "Failed to update user.";
        toast.error(errorMsg);
      } finally {
        setLoading(false);
      }
    } else {
      console.log("Not in edit mode or no user ID for edit.");
    }
  };
  const handleDeleteUser = async () => {
    if (userToDelete) {
      setLoading(true);
      const apiUrl = apiUrls["user_table"];
      try {
        await apiClient.delete(`${apiUrl}${userToDelete}/`);
        toast.success("User deleted successfully!");
        fetchTableData("user_create");
        setUserToDelete(null);
        setIsModalVisible(false);
      } catch (error) {
        console.error("Error deleting user:", error);
        const errorMsg =
          error.response?.data?.detail ||
          error.message ||
          "Failed to delete user.";
        toast.error(errorMsg);
      } finally {
        setLoading(false);
      }
    }
  };

  const handleSwitchClick = (item) => {
    setSelectedItem(item);
    setIsModalVisibleSession(true);
  };
  const confirmActivation = async () => {
    if (selectedItem) {
      setLoading(true);
      try {
        const data = { session_code: selectedItem?.session_code };
        const response = await apiClient.post(apiUrls["current_session"], data);
        toast.success(response?.data?.message || "Session activated.");
        fetchTableData("sessions");
      } catch (error) {
        console.error("Error activating session:", error);
        toast.error("Failed to activate session.");
      } finally {
        setIsModalVisibleSession(false);
        setSelectedItem(null);
        setLoading(false);
      }
    }
  };
  const handleCancelActivation = () => {
    setIsModalVisibleSession(false);
  };
  const formatDate = (dateString) => {
    if (!dateString) return "N/A";
    try {
      return new Date(dateString).toLocaleString();
    } catch (e) {
      return dateString;
    }
  };

  const filteredUsers = useMemo(() => {
    if (selectedValue !== "user_create" || !tableData) return [];
    return tableData.filter((user) => {
      const matchesSearch =
        (user.user_name &&
          user.user_name.toLowerCase().includes(searchTerm.toLowerCase())) ||
        (user.user_email &&
          user.user_email.toLowerCase().includes(searchTerm.toLowerCase())) ||
        (user.user_mobile && user.user_mobile.includes(searchTerm));
      
      const roleName = user.user_role_name || user.user_role || "";
      const matchesRole = selectedRoleFilter ? roleName === selectedRoleFilter : true;
      
      return matchesSearch && matchesRole;
    });
  }, [tableData, searchTerm, selectedRoleFilter, selectedValue]);

  const paginatedUsers = useMemo(() => {
    if (selectedValue !== "user_create") return [];
    const startIndex = (currentPage - 1) * ITEMS_PER_PAGE;
    return filteredUsers.slice(startIndex, startIndex + ITEMS_PER_PAGE);
  }, [filteredUsers, currentPage, selectedValue]);

  const totalPages = useMemo(() => {
    if (selectedValue !== "user_create") return 0;
    return Math.ceil(filteredUsers.length / ITEMS_PER_PAGE);
  }, [filteredUsers, selectedValue]);

  const handleSearchChange = (e) => {
    setSearchTerm(e.target.value);
    setCurrentPage(1);
  };

  const renderForm = () => {
    // ... (form rendering logic remains largely the same)
    if (!selectedValue) return null;
    const currentFormTitle = configOptions.find(
      (opt) => opt.value === selectedValue
    )?.label;
    return (
      <div className={styles.formContainer}>
        <h2 className={styles.formTitle}>
          {editMode ? `Edit ${currentFormTitle}` : `Create ${currentFormTitle}`}
        </h2>
        <form
          className={styles.configForm}
          onSubmit={
            selectedValue === "roles" ? handleRolesSubmit : handleSubmit
          }
        >
          {selectedValue === "sessions"
            ? null
            : field1 &&
              selectedValue !== "user_create" && (
                <input
                  type="text"
                  name={field1}
                  value={inputData[field1] || ""}
                  onChange={handleInputChange}
                  placeholder={`Enter ${field1.replace(/_/g, " ")}`}
                  className={styles.textInput}
                  required
                />
              )}
          {selectedValue === "entity-types" && extraField1 && (
            <textarea
              name={extraField1}
              value={inputData[extraField1] || ""}
              onChange={handleInputChange}
              placeholder={`Enter ${extraField1.replace(/_/g, " ")}`}
              className={styles.textInput}
            />
          )}
          {selectedValue === "roles_permissions" && (
            <select
              name="entity"
              value={inputData["entity"] || ""}
              onChange={handleInputChange}
              className={styles.selectInput}
              required
            >
              <option value="">Select Entity</option>
              {entityData.map((entity) => (
                <option key={entity.entity_id} value={entity.entity_id}>
                  {entity.entity_name}
                </option>
              ))}
            </select>
          )}
          {selectedValue === "roles" && (
            <>
              <input
                type="text"
                name="role_name"
                value={inputData["role_name"] || ""}
                onChange={handleInputChange}
                placeholder="Enter Role Name"
                className={styles.textInput}
                required
              />
              <Select
                mode="multiple"
                style={{ width: "100%" }}
                placeholder="Select Permissions"
                value={inputData.roles_permissions || []}
                onChange={(value) =>
                  handleInputChange1("roles_permissions", value)
                }
                optionFilterProp="children"
                className={styles.selectInputAnt}
                filterOption={(input, option) =>
                  option.children.toLowerCase().indexOf(input.toLowerCase()) >=
                  0
                }
              >
                {permissionData.map((perm) => (
                  <Select.Option
                    key={perm.permission_id}
                    value={perm.permission_id}
                  >
                    {`${perm.permission_name} (Entity: ${
                      perm.entity_name || "N/A"
                    })`}
                  </Select.Option>
                ))}
              </Select>
            </>
          )}
          {field2 &&
            selectedValue !== "sessions" &&
            selectedValue !== "user_create" && (
              <select
                name={field2}
                value={inputData[field2] || "active"}
                onChange={handleInputChange}
                className={styles.selectInput}
                required
              >
                <option value="active">Active</option>
                <option value="inactive">Inactive</option>
              </select>
            )}
          {selectedValue === "user_create" && (
            <select
              name="status"
              value={inputData.status || "active"}
              onChange={handleInputChange}
              className={styles.selectInput}
            >
              <option value="active">Active</option>
              <option value="inactive">Inactive</option>
            </select>
          )}
          {selectedValue === "sessions" && (
            <>
              <div className={styles.formRow}>
                <select
                  name="start_year"
                  value={inputData.start_year || ""}
                  onChange={handleInputChange}
                  className={styles.selectInput}
                  required
                >
                  <option value="">Start Year</option>
                  {Array.from(
                    { length: 10 },
                    (_, i) => new Date().getFullYear() - 5 + i
                  ).map((year) => (
                    <option key={year} value={year.toString()}>
                      {year}
                    </option>
                  ))}
                </select>
                <select
                  name="end_year"
                  value={inputData.end_year || ""}
                  onChange={handleInputChange}
                  className={styles.selectInput}
                  required
                >
                  <option value="">End Year</option>
                  {Array.from(
                    { length: 10 },
                    (_, i) => new Date().getFullYear() - 5 + i
                  ).map((year) => (
                    <option key={year} value={year.toString()}>
                      {year}
                    </option>
                  ))}
                </select>
              </div>
              <div className={styles.formRow}>
                <select
                  name="start_month"
                  value={inputData.start_month || ""}
                  onChange={handleInputChange}
                  className={styles.selectInput}
                  required
                >
                  <option value="">Start Month</option>
                  {[
                    "January",
                    "February",
                    "March",
                    "April",
                    "May",
                    "June",
                    "July",
                    "August",
                    "September",
                    "October",
                    "November",
                    "December",
                  ].map((month, index) => (
                    <option
                      key={month}
                      value={(index + 1).toString().padStart(2, "0")}
                    >
                      {month}
                    </option>
                  ))}
                </select>
                <select
                  name="end_month"
                  value={inputData.end_month || ""}
                  onChange={handleInputChange}
                  className={styles.selectInput}
                  required
                >
                  <option value="">End Month</option>
                  {[
                    "January",
                    "February",
                    "March",
                    "April",
                    "May",
                    "June",
                    "July",
                    "August",
                    "September",
                    "October",
                    "November",
                    "December",
                  ].map((month, index) => (
                    <option
                      key={month}
                      value={(index + 1).toString().padStart(2, "0")}
                    >
                      {month}
                    </option>
                  ))}
                </select>
              </div>
            </>
          )}
          {selectedValue === "user_create" && (
            <div className={styles.userFormGrid}>
              <select
                name="title_id"
                value={inputData["title_id"] || ""}
                onChange={handleInputChange}
                className={styles.selectInput}
                required
              >
                <option value="">Select Title</option>
                {titles.map((title) => (
                  <option key={title.title_id} value={title.title_id}>
                    {title.title_name}
                  </option>
                ))}
              </select>
              <input
                type="text"
                name="user_name"
                value={inputData["user_name"] || ""}
                onChange={handleInputChange}
                placeholder="Full Name"
                className={styles.textInput}
                required
              />
              <input
                type="text"
                name="username"
                value={inputData["username"] || ""}
                onChange={handleInputChange}
                placeholder="Username (unique)"
                className={styles.textInput}
                required
              />
              <input
                type="email"
                name="user_email"
                value={inputData["user_email"] || ""}
                onChange={handleInputChange}
                placeholder="Email"
                className={styles.textInput}
                required
              />
              <input
                type="text"
                name="emp_code"
                value={inputData["emp_code"] || ""}
                onChange={handleInputChange}
                placeholder="Employee Code"
                className={styles.textInput}
                required
              />
              <input
                type="text"
                name="user_mobile"
                value={inputData["user_mobile"] || ""}
                onChange={handleInputChange}
                placeholder="Mobile Number"
                className={styles.textInput}
                required
              />
              <select
                name="gender"
                value={inputData["gender"] || ""}
                onChange={handleInputChange}
                className={styles.selectInput}
                required
              >
                <option value="">Select Gender</option>
                {genders.map((gender) => (
                  <option key={gender.gender_id} value={gender.gender_id}>
                    {gender.gender_name}
                  </option>
                ))}
              </select>
              <select
                name="user_role"
                value={inputData["user_role"] || ""}
                onChange={handleInputChange}
                className={styles.selectInput}
                required
              >
                <option value="">Select Role</option>
                {roles.map((role) => (
                  <option key={role.role_id} value={role.role_id}>
                    {role.role_name}
                  </option>
                ))}
              </select>
              <select
                name="desig_id"
                value={inputData["desig_id"] || ""}
                onChange={handleInputChange}
                className={styles.selectInput}
                required
              >
                <option value="">Select Designation</option>
                {designations.map((desig) => (
                  <option key={desig.desig_id} value={desig.desig_id}>
                    {desig.desig_name}
                  </option>
                ))}
              </select>
              <select
                name="dept_id"
                value={inputData["dept_id"] || ""}
                onChange={handleInputChange}
                className={styles.selectInput}
                required
              >
                <option value="">Select Department</option>
                {departments.map((dept) => (
                  <option key={dept.dept_id} value={dept.dept_id}>
                    {dept.dept_name}
                  </option>
                ))}
              </select>
              <select
                name="is_cordinator"
                value={inputData["is_cordinator"] || "inactive"}
                onChange={handleInputChange}
                className={styles.selectInput}
              >
                <option value="inactive">Coordinator: No</option>
                <option value="active">Coordinator: Yes</option>
              </select>
              <input
                type="password"
                name="password"
                value={inputData["password"] || ""}
                onChange={handleInputChange}
                placeholder={editMode ? "New password (optional)" : "Password"}
                className={styles.textInput}
                required={!editMode}
              />
            </div>
          )}
          <div className={styles.formActions}>
            <button
              type="submit"
              className={styles.submitButton}
              disabled={loading}
            >
              {loading ? <Spin size="small" /> : editMode ? "Update" : "Submit"}
            </button>
            {editMode && (
              <button
                onClick={() => {
                  setEditMode(null);
                  setInputData({});
                }}
                type="button"
                className={styles.cancelButton}
              >
                Cancel
              </button>
            )}
          </div>
        </form>
      </div>
    );
  };

  const renderTable = () => {
    // ... (table rendering logic remains largely the same)
    if (!selectedValue) return null;

    const dataToRender =
      selectedValue === "user_create" ? paginatedUsers : tableData;

    if (loading && dataToRender.length === 0) {
      return (
        <div className={styles.loadingContainer}>
          <Spin size="large" />
        </div>
      );
    }
    if (!loading && dataToRender.length === 0 && selectedValue) {
      return (
        <div className={styles.tableContainerWrapper}>
          <h2 className={styles.tableTitle}>
            {configOptions.find((opt) => opt.value === selectedValue)?.label}{" "}
            Data
          </h2>
          {selectedValue === "user_create" && (
            <div className={styles.searchContainer} style={{ display: 'flex', gap: '10px' }}>
              <Input
                prefix={<FaSearch style={{ color: "rgba(0,0,0,.25)" }} />}
                placeholder="Search by Name, Email, or Mobile"
                value={searchTerm}
                onChange={handleSearchChange}
                className={styles.searchInput}
                allowClear
              />
              <Select
                placeholder="Filter by Role"
                value={selectedRoleFilter || undefined}
                onChange={(value) => {
                  setSelectedRoleFilter(value);
                  setCurrentPage(1);
                }}
                style={{ width: 200 }}
                allowClear
              >
                <Select.Option value="Club">Club</Select.Option>
                {roles.map(r => (
                  <Select.Option key={r.role_id} value={r.role_name}>{r.role_name}</Select.Option>
                ))}
              </Select>
            </div>
          )}
          <p className={styles.noDataMessage}>
            No data available for{" "}
            {configOptions.find((opt) => opt.value === selectedValue)?.label}.
            {selectedValue === "user_create" &&
              searchTerm &&
              " Try adjusting your search."}
          </p>
        </div>
      );
    }

    const currentTableTitle = configOptions.find(
      (opt) => opt.value === selectedValue
    )?.label;

    return (
      <div className={styles.tableContainerWrapper}>
        <h2 className={styles.tableTitle}>{currentTableTitle} Data</h2>
        {loading && (
          <div className={styles.tableLoadingOverlay}>
            <Spin />
          </div>
        )}

        {selectedValue === "user_create" && (
          <div className={styles.searchContainer} style={{ display: 'flex', gap: '10px', marginBottom: '1rem' }}>
            <Input
              prefix={<FaSearch style={{ color: "rgba(0,0,0,.45)" }} />}
              placeholder="Search by Name, Email, or Mobile"
              value={searchTerm}
              onChange={handleSearchChange}
              className={styles.searchInput}
              allowClear
            />
            <Select
              placeholder="Filter by Role"
              value={selectedRoleFilter || undefined}
              onChange={(value) => {
                setSelectedRoleFilter(value);
                setCurrentPage(1);
              }}
              style={{ width: 200 }}
              allowClear
            >
              <Select.Option value="Club">Club</Select.Option>
              {roles.map(r => (
                <Select.Option key={r.role_id} value={r.role_name}>{r.role_name}</Select.Option>
              ))}
            </Select>
          </div>
        )}

        <div className={styles.tableResponsiveWrapper}>
          <table className={styles.configTable}>
            <thead>
              <tr>
                {selectedValue === "user_create" ? (
                  <>
                    <th>Full Name</th>
                    <th>Username</th>
                    <th>Email</th>
                    <th>Mobile</th>
                    <th>Emp Code</th>
                    <th>Password (Hashed)</th>
                    <th>Role</th>
                    <th>Designation</th>
                    <th>Department</th>
                    <th>Title</th>
                    <th>Gender</th>
                    <th>Coordinator</th>
                    <th>Status</th>
                    <th>Created At</th>
                    <th>Updated At</th>
                    <th>Last Login IP</th>
                    <th>Actions</th>
                  </>
                ) : (
                  <>
                    {field1 && <th>{field1.replace(/_/g, " ")}</th>}
                    {selectedValue === "roles_permissions" && (
                      <th>Entity Name</th>
                    )}
                    {selectedValue === "roles" && <th>Permissions</th>}
                    {field2 && <th>{field2.replace(/_/g, " ")}</th>}
                    <th>Actions</th>
                    {selectedValue === "sessions" && <th>Set Active</th>}
                  </>
                )}
              </tr>
            </thead>
            <tbody>
              {dataToRender.map((item, index) => (
                <tr key={item[getIdFieldName()] || index}>
                  {selectedValue === "user_create" ? (
                    <>
                      <td>{item.user_name}</td>
                      <td>{item.username}</td>
                      <td>
                        <div className={styles.copyableCell}>
                          <span>{item.user_email}</span>
                          <FaCopy
                            className={styles.copyIcon}
                            onClick={() => handleCopy(item.user_email, "Email")}
                            title="Copy Email"
                          />
                        </div>
                      </td>
                      <td>{item.user_mobile}</td>
                      <td>{item.emp_code}</td>
                      <td>
                        <div className={styles.copyableCell}>
                          <span>{item.user_role_name === 'Club' ? item.password_display : "********"}</span>
                          <FaCopy
                            className={styles.copyIcon}
                            onClick={() =>
                              handleCopy(item.user_role_name === 'Club' ? item.password_display : item.password, "Password")
                            }
                            title={item.user_role_name === 'Club' ? "Copy Password" : "Copy Password Hash"}
                          />
                        </div>
                      </td>
                      <td>{item.user_role_name || item.user_role}</td>
                      <td>{item.designation_name}</td>
                      <td>{item.department_name}</td>
                      <td>{item.title_name}</td>
                      <td>{item.gender_name}</td>
                      <td>
                        <span
                          className={
                            item.is_cordinator === "active"
                              ? styles.statusActive
                              : styles.statusInactive
                          }
                        >
                          {item.is_cordinator}
                        </span>
                      </td>
                      <td>
                        <span
                          className={
                            item.status === "active"
                              ? styles.statusActive
                              : styles.statusInactive
                          }
                        >
                          {item.status}
                        </span>
                      </td>
                      <td>{formatDate(item.created_at)}</td>
                      <td>{formatDate(item.updated_at)}</td>
                      <td>{item.last_login_ip || "N/A"}</td>
                      <td className={styles.actionButtonsCell}>
                        <button
                          onClick={() => showDrawer(item)}
                          className={`${styles.actionButton} ${styles.viewButton}`}
                          title="View Details"
                        >
                          <IoMdEye />
                        </button>
                        <button
                          onClick={() => handleEdit(item)}
                          className={`${styles.actionButton} ${styles.editButton}`}
                          title="Edit User"
                        >
                          <BiSolidEdit />
                        </button>
                        <button
                          onClick={() => showDeleteConfirm(item.id)}
                          className={`${styles.actionButton} ${styles.deleteButton}`}
                          title="Delete User"
                        >
                          <MdDelete />
                        </button>
                      </td>
                    </>
                  ) : (
                    <>
                      {field1 && <td>{item[field1]}</td>}
                      {selectedValue === "roles_permissions" && (
                        <td>{item.entity_name}</td>
                      )}
                      {selectedValue === "roles" && (
                        <td>
                          {(item.permissions || [])
                            .map((p) => p.permission_name)
                            .join(", ") || "N/A"}
                        </td>
                      )}
                      {field2 && (
                        <td>
                          <span
                            className={
                              item[field2] === "active" || item[field2] === true
                                ? styles.statusActive
                                : styles.statusInactive
                            }
                          >
                            {String(item[field2])}
                          </span>
                        </td>
                      )}
                      <td className={styles.actionButtonsCell}>
                        <button
                          onClick={() => handleEdit(item)}
                          className={`${styles.actionButton} ${styles.editButton}`}
                        >
                          Edit
                        </button>
                        <button
                          onClick={() => handleDelete(item)}
                          className={`${styles.actionButton} ${styles.deleteButton}`}
                        >
                          Delete
                        </button>
                      </td>
                      {selectedValue === "sessions" && (
                        <td>
                          <Switch
                            checked={item.is_active || item.status === "active"}
                            onChange={() => handleSwitchClick(item)}
                            checkedChildren="ON"
                            unCheckedChildren="OFF"
                            disabled={
                              item.is_active || item.status === "active"
                            }
                          />
                        </td>
                      )}
                    </>
                  )}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        {selectedValue === "user_create" && totalPages > 1 && (
          <div className={styles.paginationContainer}>
            <button
              onClick={() => setCurrentPage((prev) => Math.max(prev - 1, 1))}
              disabled={currentPage === 1}
              className={styles.paginationButton}
            >
              Previous
            </button>
            <span className={styles.paginationInfo}>
              Page {currentPage} of {totalPages}
            </span>
            <button
              onClick={() =>
                setCurrentPage((prev) => Math.min(prev + 1, totalPages))
              }
              disabled={currentPage === totalPages}
              className={styles.paginationButton}
            >
              Next
            </button>
          </div>
        )}
      </div>
    );
  };

  return (
    <div className={styles.userConfigInterface}>
      <ToastContainer
        position="top-right"
        autoClose={5000}
        hideProgressBar={false}
        newestOnTop={false}
        closeOnClick
        rtl={false}
        pauseOnFocusLoss
        draggable
        pauseOnHover
        theme="light" // or "dark" or "colored"
      />
      <header className={styles.header}>
        <h3>Admin Configuration Panel</h3>
      </header>

      <div className={styles.cardGrid}>
        {configOptions.map((option) => (
          <div
            key={option.value}
            className={`${styles.optionCard} ${
              selectedValue === option.value ? styles.activeCard : ""
            }`}
            onClick={() => handleCardSelect(option.value)}
            role="button"
            tabIndex={0}
            onKeyPress={(e) =>
              e.key === "Enter" && handleCardSelect(option.value)
            }
          >
            <div className={styles.cardIcon}>{option.icon}</div>
            <h3>{option.label}</h3>
          </div>
        ))}
      </div>

      {selectedValue && (
        <div className={styles.contentContainer}>
          {renderForm()}
          {(selectedValue === "user_create"
            ? paginatedUsers.length > 0
            : tableData.length > 0) ||
          (selectedValue && !loading)
            ? renderTable()
            : loading && (
                <div className={styles.loadingContainer}>
                  <Spin size="large" />
                </div>
              )}
          {!loading &&
            selectedValue &&
            (selectedValue === "user_create"
              ? paginatedUsers.length === 0
              : tableData.length === 0) &&
            renderTable()}
        </div>
      )}

      {selectedValue === "user_create" && (
        <div className={styles.coord}>
          <button
            className={styles.cordButton}
            onClick={postCoordinator}
            disabled={loading}
          >
            {loading ? <Spin size="small" /> : "Sync Coordinators"}
          </button>
        </div>
      )}

      <Drawer
        title="User Details"
        placement="right"
        onClose={onCloseDrawer}
        open={drawerVisible}
        width={450}
        className={styles.drawerStyles}
      >
        {selectedUser && (
          <div className={styles.userDetails}>
            <table className={styles.userDetailsTable}>
              <tbody>
                <tr>
                  <td>
                    <strong>Username:</strong>
                  </td>
                  <td>{selectedUser.username}</td>
                </tr>
                <tr>
                  <td>
                    <strong>Full Name:</strong>
                  </td>
                  <td>{selectedUser.user_name}</td>
                </tr>
                <tr>
                  <td>
                    <strong>Email:</strong>
                  </td>
                  <td>{selectedUser.user_email}</td>
                </tr>
                <tr>
                  <td>
                    <strong>Mobile:</strong>
                  </td>
                  <td>{selectedUser.user_mobile}</td>
                </tr>
                <tr>
                  <td>
                    <strong>Emp Code:</strong>
                  </td>
                  <td>{selectedUser.emp_code}</td>
                </tr>
                <tr>
                  <td>
                    <strong>Role:</strong>
                  </td>
                  <td>
                    {selectedUser.user_role_name || selectedUser.user_role}
                  </td>
                </tr>
                <tr>
                  <td>
                    <strong>Designation:</strong>
                  </td>
                  <td>{selectedUser.designation_name}</td>
                </tr>
                <tr>
                  <td>
                    <strong>Department:</strong>
                  </td>
                  <td>{selectedUser.department_name}</td>
                </tr>
                <tr>
                  <td>
                    <strong>Title:</strong>
                  </td>
                  <td>{selectedUser.title_name}</td>
                </tr>
                <tr>
                  <td>
                    <strong>Gender:</strong>
                  </td>
                  <td>{selectedUser.gender_name}</td>
                </tr>
                <tr>
                  <td>
                    <strong>Coordinator:</strong>
                  </td>
                  <td>{selectedUser.is_cordinator}</td>
                </tr>
                <tr>
                  <td>
                    <strong>Status:</strong>
                  </td>
                  <td>{selectedUser.status}</td>
                </tr>
                <tr>
                  <td>
                    <strong>Created At:</strong>
                  </td>
                  <td>{formatDate(selectedUser.created_at)}</td>
                </tr>
                <tr>
                  <td>
                    <strong>Updated At:</strong>
                  </td>
                  <td>{formatDate(selectedUser.updated_at)}</td>
                </tr>
                <tr>
                  <td>
                    <strong>Last Login IP:</strong>
                  </td>
                  <td>{selectedUser.last_login_ip || "N/A"}</td>
                </tr>
              </tbody>
            </table>
            <div className={styles.userActions}>
              <button
                className={`${styles.actionButton} ${styles.editButton}`}
                onClick={() => {
                  handleEdit(selectedUser);
                  onCloseDrawer();
                }}
              >
                <BiSolidEdit /> Edit
              </button>
              <button
                className={`${styles.actionButton} ${styles.deleteButton}`}
                onClick={() => {
                  showDeleteConfirm(selectedUser.id);
                  onCloseDrawer();
                }}
              >
                <MdDelete /> Delete
              </button>
            </div>
          </div>
        )}
      </Drawer>

      <Modal
        title="Confirm Deletion"
        open={isModalVisible}
        onOk={handleDeleteUser}
        onCancel={() => setIsModalVisible(false)}
        confirmLoading={loading}
        okText="Delete"
        cancelText="Cancel"
      >
        <p>Are you sure you want to delete this user?</p>
      </Modal>
      <Modal
        title="Confirm Session Activation"
        open={isModalVisibleSession}
        onOk={confirmActivation}
        onCancel={handleCancelActivation}
        confirmLoading={loading}
        okText="Activate"
        cancelText="Cancel"
      >
        <p>Are you sure you want to make this session active?</p>
        {selectedItem && (
          <p>
            Session: {selectedItem.start_year}-{selectedItem.end_year} (
            {selectedItem.start_month} to {selectedItem.end_month})
          </p>
        )}
      </Modal>
    </div>
  );
};

export default Users;
