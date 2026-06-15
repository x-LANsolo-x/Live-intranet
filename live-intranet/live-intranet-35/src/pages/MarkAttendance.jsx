import React, { useState, useEffect } from "react";
import Swal from "sweetalert2";
import { Table, Button, Input, Tag, Space, Card, Typography, Switch, Spin, Select, message, Skeleton } from "antd";
import {
  Search,
  Lock,
  Unlock,
  Save,
  CheckCircle,
  ChevronLeft,
  Calendar,
  Users,
  AlertCircle,
  RefreshCcw
} from "lucide-react";
import "./MarkAttendance.css";
import apiClient from "../config/apiClient";
import { SearchOutlined } from "@ant-design/icons";

const { Title, Text } = Typography;

const MarkAttendance = () => {
  const [events, setEvents] = useState([]);
  const [selectedEventId, setSelectedEventId] = useState(null);
  const [eventDetails, setEventDetails] = useState(null);
  const [students, setStudents] = useState([]);
  const [loadingEvents, setLoadingEvents] = useState(true);
  const [loadingTable, setLoadingTable] = useState(false);
  const [searchText, setSearchText] = useState("");
  const [isSaving, setIsSaving] = useState(false);
  const [isLocking, setIsLocking] = useState(false);

  // Get user info to check for Admin role
  const user = JSON.parse(localStorage.getItem("user"));
  const isAdmin = user?.user_role?.role_name === "Admin";

  useEffect(() => {
    fetchActiveEvents();
  }, []);

  const fetchActiveEvents = async () => {
    setLoadingEvents(true);
    try {
      const userData = JSON.parse(localStorage.getItem("user"));
      const response = await apiClient.post("events/ready-for-attendance/", {
        reg_id: userData?.secretary_details?.[0]?.reg_id,
      });
      setEvents(response.data);
      if (response.data.length > 0) {
        // Pre-select the first event if available
        handleEventSelect(response.data[0].er_id);
      }
    } catch (error) {
      console.error("Error fetching events:", error);
      message.error("Failed to load events");
    } finally {
      setLoadingEvents(false);
    }
  };

  const handleEventSelect = async (erId) => {
    setSelectedEventId(erId);
    setLoadingTable(true);
    try {
      const response = await apiClient.get(`attendance-table/${erId}/`);
      setEventDetails(response.data);
      setStudents(response.data.students);
    } catch (error) {
      console.error("Error fetching attendance table:", error);
      Swal.fire("Error", "Could not load student list for this event.", "error");
    } finally {
      setLoadingTable(false);
    }
  };

  const handleAttendanceToggle = (ejId, checked) => {
    setStudents(prev => prev.map(s =>
      s.ej_id === ejId ? { ...s, is_present: checked } : s
    ));
  };

  const saveAttendance = async () => {
    setIsSaving(true);
    try {
      const payload = {
        attendance: students.map(s => ({ ej_id: s.ej_id, is_present: s.is_present }))
      };
      await apiClient.post(`bulk-attendance/${selectedEventId}/`, payload);
      Swal.fire("Saved!", "Attendance has been updated successfully.", "success");
    } catch (error) {
      console.error("Error saving attendance:", error);
      // Check if backend returned a lock error
      if (error.response?.status === 403) {
        Swal.fire("Locked", error.response.data.error || "This record is locked.", "warning");
      } else {
        Swal.fire("Error", "Failed to save attendance changes.", "error");
      }
    } finally {
      setIsSaving(false);
    }
  };

  const lockAttendance = async () => {
    const result = await Swal.fire({
      title: "Are you sure?",
      text: "Once locked, you will not be able to modify the attendance anymore!",
      icon: "warning",
      showCancelButton: true,
      confirmButtonColor: "#d33",
      cancelButtonColor: "#3085d6",
      confirmButtonText: "Yes, submit & lock!"
    });

    if (result.isConfirmed) {
      setIsLocking(true);
      try {
        await apiClient.post(`lock-attendance/${selectedEventId}/`);
        setEventDetails(prev => ({ ...prev, attendance_locked: true }));
        Swal.fire("Locked!", "Attendance for this event is now immutable.", "success");
      } catch (error) {
        console.error("Error locking attendance:", error);
        Swal.fire("Error", "Failed to lock attendance. Please try again.", "error");
      } finally {
        setIsLocking(false);
      }
    }
  };

  const filteredStudents = students.filter(s =>
    s.member_name.toLowerCase().includes(searchText.toLowerCase()) ||
    s.member_uid.toLowerCase().includes(searchText.toLowerCase())
  );

  const eventLocked = eventDetails?.attendance_locked;

  const columns = [
    {
      title: "Student Details",
      dataIndex: "member_name",
      key: "member_name",
      render: (text, record) => (
        <div className="member-info">
          <span className="member-name">{text}</span>
          <span className="member-uid">{record.member_uid}</span>
        </div>
      ),
      sorter: (a, b) => a.member_name.localeCompare(b.member_name),
    },
    {
      title: "Department",
      dataIndex: "department",
      key: "department",
      render: (dept) => <Tag color="blue" className="status-tag">{dept}</Tag>,
    },
    {
      title: "Attendance Status",
      dataIndex: "is_present",
      key: "is_present",
      align: 'center',
      render: (isPresent, record) => (
        <Space size="middle">
          <Switch
            checked={isPresent}
            onChange={(checked) => handleAttendanceToggle(record.ej_id, checked)}
            disabled={eventLocked && !isAdmin}
            checkedChildren={<CheckCircle size={14} style={{ marginTop: 4 }} />}
            unCheckedChildren={<AlertCircle size={14} style={{ marginTop: 4 }} />}
          />
          <Text type={isPresent ? "success" : "secondary"} strong>
            {isPresent ? "Present" : "Absent"}
          </Text>
        </Space>
      ),
    }
  ];

  return (
    <div className="mark-attendance-page">
      <div style={{ maxWidth: 1200, margin: '0 auto' }}>
        <div style={{ marginBottom: 24, display: 'flex', alignItems: 'center', gap: 12 }}>
          <div style={{ background: 'var(--attendance-primary)', padding: 10, borderRadius: 12, display: 'flex' }}>
            <Users size={24} color="white" />
          </div>
          <div>
            <Title level={2} style={{ margin: 0, fontSize: 28, fontWeight: 800 }}>Event Attendance</Title>
            <Text type="secondary">Manage and track student participation for your events</Text>
          </div>
        </div>

        <Card className="attendance-header-card">
          <div className="controls-row">
            <div className="search-and-filter">
              <Select
                placeholder="Choose an event to manage..."
                className="premium-select"
                value={selectedEventId}
                onChange={(val) => handleEventSelect(val)}
                loading={loadingEvents}
                suffixIcon={<Calendar size={18} />}
              >
                {events.map(ev => (
                  <Select.Option key={ev.er_id} value={ev.er_id}>
                    {ev.event_name}
                  </Select.Option>
                ))}
              </Select>

              <Input
                placeholder="Search students by name or UID..."
                prefix={<Search size={18} style={{ color: '#94a3b8', marginRight: 8 }} />}
                className="premium-search"
                value={searchText}
                onChange={e => setSearchText(e.target.value)}
                disabled={!selectedEventId}
              />
            </div>

            <div className="action-buttons">
              {eventLocked ? (
                <div className="locked-badge">
                  <Lock size={16} /> LOCKED
                </div>
              ) : selectedEventId && (
                <div className="unlocked-badge">
                  <Unlock size={16} /> ACTIVE
                </div>
              )}

              {selectedEventId && (
                <>
                  <Button
                    type="default"
                    className="premium-btn save-btn"
                    icon={<Save size={18} />}
                    onClick={saveAttendance}
                    disabled={loadingTable || (eventLocked && !isAdmin)}
                  >
                    Save Updates
                  </Button>

                  {!eventLocked && (
                    <Button
                      type="primary"
                      className="premium-btn lock-btn"
                      icon={<Lock size={18} />}
                      onClick={lockAttendance}
                      disabled={loadingTable}
                    >
                      Submit & Lock
                    </Button>
                  )}
                </>
              )}
            </div>
          </div>
        </Card>

        <Card className="attendance-table-card">
          {selectedEventId ? (
            <Table
              columns={columns}
              dataSource={filteredStudents}
              rowKey="ej_id"
              loading={loadingTable}
              pagination={{
                pageSize: 15,
                showTotal: (total) => `Total ${total} students registered`
              }}
              className="custom-attendance-table"
              locale={{
                emptyText: (
                  <div className="empty-state">
                    <div className="empty-icon"><Users size={48} /></div>
                    <Text type="secondary">No students found for this event.</Text>
                  </div>
                )
              }}
            />
          ) : (
            <div className="empty-state">
              <div className="empty-icon"><Calendar size={64} strokeWidth={1} /></div>
              <Title level={4} style={{ color: '#64748b' }}>Select an Event</Title>
              <Text type="secondary" style={{ fontSize: 16 }}>
                Choose an event from the dropdown above to view and manage student attendance.
              </Text>
            </div>
          )}
        </Card>
      </div>
    </div>
  );
};

export default MarkAttendance;
