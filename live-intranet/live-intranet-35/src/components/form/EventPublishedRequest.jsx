"use client"

import { useState, useEffect } from "react"
import { Table, Button, Drawer, Input, Select, Modal, Form, message } from "antd"
import { EyeOutlined, SearchOutlined, DownloadOutlined } from "@ant-design/icons"
import Swal from "sweetalert2"
import styles from "./EventPublishedRequest.module.css"
import { FaFilePdf, FaImage, FaFileExcel } from "react-icons/fa"
import * as XLSX from "xlsx"
import apiClient from "../../config/apiClient"

const { TextArea } = Input

const EventPublishedRequest = () => {
  const [events, setEvents] = useState([])
  const [loading, setLoading] = useState(false)
  const [drawerVisible, setDrawerVisible] = useState(false)
  const [selectedEvent, setSelectedEvent] = useState(null)
  const [searchText, setSearchText] = useState("")
  const [statusFilter, setStatusFilter] = useState("All")
  const [modalVisible, setModalVisible] = useState(false)
  const [form] = Form.useForm()
  const [joineeData, setJoineeData] = useState([])
  const [drawerOpen, setDrawerOpen] = useState(false)
  const [joineeEventDetails, setJoineeEventDetails] = useState(null)
  const [downloadLoading, setDownloadLoading] = useState(false)

  useEffect(() => {
    fetchEvents()
  }, [])

  const fetchEvents = async () => {
    setLoading(true)
    try {
      const response = await apiClient.get("get_all_event_request/")
      setEvents(response.data)
    } catch (error) {
      console.error("Error fetching events:", error)
      Swal.fire({
        icon: "error",
        title: "Oops...",
        text: "Failed to load events. Please try again later.",
      })
    } finally {
      setLoading(false)
    }
  }

  const handleStatusChange = async (record, status) => {
    setSelectedEvent({ ...record, newStatus: status })
    setModalVisible(true)
  }

  const handleModalOk = async () => {
    try {
      const values = await form.validateFields()
      const payload = {
        status: selectedEvent.newStatus,
        remark: values.remark,
      }
      if (selectedEvent?.newStatus === "Approved") {
        payload.priority = values.priority
      }
      await apiClient.put(`events/${selectedEvent.er_id}/update/`, payload)
      setModalVisible(false)
      Swal.fire({
        icon: "success",
        title: "Success",
        text: `Event status changed to ${selectedEvent?.newStatus}`,
      })
      fetchEvents()
    } catch (error) {
      console.error("Error changing status:", error)
      Swal.fire({
        icon: "error",
        title: "Error",
        text: "Failed to change event status. Please try again.",
      })
    }
  }

  const showDrawer = (record) => {
    setSelectedEvent(record)
    setDrawerVisible(true)
  }

  const closeDrawer = () => {
    setDrawerVisible(false)
  }

  const handleStatusFilter = (status) => {
    setStatusFilter(status)
  }

  const handleSearch = (value) => {
    setSearchText(value)
  }

  const filteredEvents = events.filter((event) => {
    const matchesSearch = event.event_name.toLowerCase().includes(searchText.toLowerCase())
    const matchesStatus = statusFilter === "All" || event.status === statusFilter
    return matchesSearch && matchesStatus
  })

  const handleViewJoinees = async (er_id) => {
    try {
      const response = await apiClient.get(`/event-joinee-details/${er_id}/`)
      console.log(response, "RESPONSE FROM JOINEE DETAILS")
      if (response?.data) {
        setJoineeEventDetails(response.data)
        setJoineeData(response?.data?.joinees || [])
        setDrawerOpen(true)
      }
    } catch (error) {
      console.error("Failed to fetch joinee details", error)
      Swal.fire({
        icon: "error",
        title: "Error",
        text: "Failed to fetch joinee details. Please try again.",
      })
    }
  }

  // Excel Download Function
  const downloadJoineesExcel = () => {
    if (!joineeData || joineeData.length === 0) {
      message.warning("No joinee data available to download")
      return
    }

    setDownloadLoading(true)

    try {
      // Prepare data for Excel
      const excelData = joineeData.map((joinee, index) => ({
        "S.No": index + 1,
        "Member UID": joinee.member_uid || "N/A",
        "QR Code": joinee.qr_code || "N/A",
        "Session Code": joinee.session_code || "N/A",
        "Joinee ID": joinee.ej_id || "N/A",
        "Attendances Count": joinee.attendances ? joinee.attendances.length : 0,
      }))

      // Add event information at the top
      const eventInfo = [
        ["Event Information"],
        ["Event Name", joineeEventDetails?.event_name || "N/A"],
        ["Entity Type", joineeEventDetails?.entity?.entity_type || "N/A"],
        ["Department", joineeEventDetails?.entity?.department || "N/A"],
        ["Registration Code", joineeEventDetails?.entity?.registration_code || "N/A"],
        ["Registration Name", joineeEventDetails?.entity?.registration_name || "N/A"],
        ["Activity Type", joineeEventDetails?.activity_type || "N/A"],
        ["Start Date", joineeEventDetails?.start_date || "N/A"],
        ["End Date", joineeEventDetails?.end_date || "N/A"],
        ["Total Joinees", joineeData.length],
        [""], // Empty row
        ["Joinee Details"], // Header for joinee data
      ]

      // Create workbook
      const wb = XLSX.utils.book_new()

      // Create worksheet with event info and joinee data
      const ws = XLSX.utils.aoa_to_sheet(eventInfo)

      // Add joinee data starting from row after event info
      XLSX.utils.sheet_add_json(ws, excelData, {
        origin: `A${eventInfo.length + 1}`,
        skipHeader: false,
      })

      // Add worksheet to workbook
      XLSX.utils.book_append_sheet(wb, ws, "Event Joinees")

      // Generate filename with event name and date
      const eventName = joineeEventDetails?.event_name?.replace(/[^a-zA-Z0-9]/g, "_") || "Event"
      const currentDate = new Date().toISOString().split("T")[0]
      const filename = `${eventName}_Joinees_${currentDate}.xlsx`

      // Download file
      XLSX.writeFile(wb, filename)

      message.success("Excel file downloaded successfully!")
    } catch (error) {
      console.error("Error downloading Excel:", error)
      message.error("Failed to download Excel file")
    } finally {
      setDownloadLoading(false)
    }
  }

  // PDF View Function with better error handling
  const handleViewPDF = (pdfUrl, title = "PDF") => {
    if (!pdfUrl) {
      message.error("PDF URL not available")
      return
    }

    try {
      // Try to open in new tab first
      const newWindow = window.open(pdfUrl, "_blank", "noopener,noreferrer")

      if (!newWindow) {
        // If popup blocked, try direct download
        const link = document.createElement("a")
        link.href = pdfUrl
        link.target = "_blank"
        link.rel = "noopener noreferrer"
        link.download = `${title}.pdf`
        document.body.appendChild(link)
        link.click()
        document.body.removeChild(link)
      }
    } catch (error) {
      console.error("Error opening PDF:", error)
      message.error("Failed to open PDF. Please check the URL or try downloading.")

      // Fallback: try to download
      try {
        const link = document.createElement("a")
        link.href = pdfUrl
        link.download = `${title}.pdf`
        document.body.appendChild(link)
        link.click()
        document.body.removeChild(link)
      } catch (downloadError) {
        console.error("Download fallback failed:", downloadError)
        message.error("PDF cannot be accessed. Please contact administrator.")
      }
    }
  }

  const columns = [
    {
      title: "Event Name",
      dataIndex: "event_name",
      key: "event_name",
    },
    {
      title: "Guest Name",
      dataIndex: "organiser_guest_name",
      key: "organiser_guest_name",
    },
    {
      title: "Member Limit",
      dataIndex: "limit",
      key: "limit",
    },
    {
      title: "Entity",
      dataIndex: ["reg_details", "entity"],
      key: "entity",
    },
    {
      title: "Registration Name",
      dataIndex: ["reg_details", "registeration_name"],
      key: "registeration_name",
    },
    {
      title: "Status",
      dataIndex: "status",
      key: "status",
      render: (text) => <span className={`${styles.status} ${styles[text.toLowerCase()]}`}>{text}</span>,
    },
    {
      title: "Action",
      key: "action",
      render: (_, record) => (
        <Select
          style={{ width: 120 }}
          onChange={(value) => handleStatusChange(record, value)}
          placeholder="Select Status"
        >
          <Select.Option value="Pending">Pending</Select.Option>
          <Select.Option value="Approved">Approve</Select.Option>
          <Select.Option value="Cancelled">Reject</Select.Option>
        </Select>
      ),
    },
    {
      title: "View Full Detail",
      render: (record) => (
        <div className={styles.actionButtons}>
          <Button onClick={() => showDrawer(record)} className={styles.viewButton}>
            <EyeOutlined />
          </Button>
          <Button onClick={() => handleViewJoinees(record.er_id)} className={styles.joineeButton}>
            View Joinees
          </Button>
        </div>
      ),
    },
  ]

  const joineeColumns = [
    {
      title: "S.No",
      render: (_, __, index) => index + 1,
      width: 80,
    },
    {
      title: "Member UID",
      dataIndex: "member_uid",
      key: "member_uid",
    },
    {
      title: "QR Code",
      dataIndex: "qr_code",
      key: "qr_code",
    },
    {
      title: "Session Code",
      dataIndex: "session_code",
      key: "session_code",
    },
    {
      title: "Attendances",
      dataIndex: "attendances",
      key: "attendances",
      render: (attendances) => <span className={styles.attendanceCount}>{attendances ? attendances.length : 0}</span>,
    },
  ]

  return (
    <div className={styles.adminEventApproval}>
      <h2 className={styles.pageTitle}>On-Going Events</h2>

      <div className={styles.searchContainer}>
        <Input
          placeholder="Search by Event Name"
          prefix={<SearchOutlined />}
          onChange={(e) => handleSearch(e.target.value)}
          className={styles.searchInput}
        />
      </div>

      <div className={styles.filterButtons}>
        <Button
          type={statusFilter === "Approved" ? "primary" : "default"}
          onClick={() => handleStatusFilter("Approved")}
          className={styles.filterButton}
        >
          Approved
        </Button>
        <Button
          type={statusFilter === "Cancelled" ? "primary" : "default"}
          onClick={() => handleStatusFilter("Cancelled")}
          className={styles.filterButton}
        >
          Cancelled
        </Button>
        <Button
          type={statusFilter === "Pending" ? "primary" : "default"}
          onClick={() => handleStatusFilter("Pending")}
          className={styles.filterButton}
        >
          Pending
        </Button>
        <Button
          type={statusFilter === "All" ? "primary" : "default"}
          onClick={() => handleStatusFilter("All")}
          className={styles.filterButton}
        >
          All
        </Button>
      </div>

      <Table
        columns={columns}
        dataSource={filteredEvents}
        rowKey="uploads_id"
        loading={loading}
        className={styles.eventTable}
        scroll={{ x: 'max-content' }}
      />

      {/* Event Details Drawer */}
      <Drawer
        title="Event Details"
        placement="right"
        closable={true}
        onClose={closeDrawer}
        visible={drawerVisible}
        width={500}
        className={styles.eventDrawer}
      >
        {selectedEvent && (
          <div className={styles.eventDetails}>
            <h3 className={styles.eventTitle}>{selectedEvent.event_name}</h3>
            <div className={styles.detailItem}>
              <strong>Description:</strong> {selectedEvent.description}
            </div>
            <div className={styles.detailItem}>
              <strong>Duration:</strong> {Number(selectedEvent.duration)} Hrs
            </div>
            <div className={styles.detailItem}>
              <strong>Start Date:</strong> {selectedEvent.start_date}
            </div>
            <div className={styles.detailItem}>
              <strong>End Date:</strong> {selectedEvent.end_date}
            </div>
            <div className={styles.detailItem}>
              <strong>Start Time:</strong> {selectedEvent.start_time}
            </div>
            <div className={styles.detailItem}>
              <strong>End Time:</strong> {selectedEvent.end_time}
            </div>
            <div className={styles.detailItem}>
              <strong>Member Limit:</strong> {selectedEvent.limit}
            </div>
            <div className={styles.detailItem}>
              <strong>Registration Name:</strong> {selectedEvent.reg_details?.registeration_name}
            </div>
            <div className={styles.detailItem}>
              <strong>Department:</strong> {selectedEvent.reg_details?.department}
            </div>
            <div className={styles.detailItem}>
              <strong>Status:</strong>{" "}
              <span className={styles[selectedEvent.status?.toLowerCase()]}>{selectedEvent.status}</span>
            </div>
            <div className={styles.detailItem}>
              <strong>Remark:</strong> {selectedEvent.remark || "N/A"}
            </div>

            <div className={styles.fileLinks}>
              <Button
                onClick={() => handleViewPDF(selectedEvent.pdf_file_url, selectedEvent.event_name + "_PDF")}
                className={styles.pdfButton}
                icon={<FaFilePdf />}
              >
                View PDF
              </Button>
              <Button
                onClick={() => handleViewPDF(selectedEvent.poster_url, selectedEvent.event_name + "_Poster")}
                className={styles.posterButton}
                icon={<FaImage />}
              >
                View Poster
              </Button>
            </div>
          </div>
        )}
      </Drawer>

      {/* Joinees Drawer */}
      <Drawer
        title={
          <div className={styles.joineeDrawerTitle}>
            <span>{`Joinees of ${joineeEventDetails?.event_name || "Event"}`}</span>
            <Button
              type="primary"
              icon={<DownloadOutlined />}
              onClick={downloadJoineesExcel}
              loading={downloadLoading}
              className={styles.downloadButton}
            >
              <FaFileExcel /> Download Excel
            </Button>
          </div>
        }
        placement="right"
        width={720}
        onClose={() => setDrawerOpen(false)}
        open={drawerOpen}
        className={styles.joineeDrawer}
      >
        {joineeEventDetails ? (
          <div className={styles.joineeContent}>
            <div className={styles.eventInfo}>
              <h3 className={styles.eventInfoTitle}>Event Information</h3>
              <div className={styles.eventInfoGrid}>
                <div className={styles.infoItem}>
                  <strong>Entity Type:</strong> {joineeEventDetails.entity?.entity_type}
                </div>
                <div className={styles.infoItem}>
                  <strong>Department:</strong> {joineeEventDetails.entity?.department}
                </div>
                <div className={styles.infoItem}>
                  <strong>Registration Code:</strong> {joineeEventDetails.entity?.registration_code}
                </div>
                <div className={styles.infoItem}>
                  <strong>Registration Name:</strong> {joineeEventDetails.entity?.registration_name}
                </div>
                <div className={styles.infoItem}>
                  <strong>Activity Type:</strong> {joineeEventDetails.activity_type}
                </div>
                <div className={styles.infoItem}>
                  <strong>Start Date:</strong> {joineeEventDetails.start_date}
                </div>
                <div className={styles.infoItem}>
                  <strong>End Date:</strong> {joineeEventDetails.end_date}
                </div>
                <div className={styles.infoItem}>
                  <strong>Total Joinees:</strong> {joineeData.length}
                </div>
              </div>
            </div>

            <div className={styles.joineeTable}>
              <div className={styles.joineeTableHeader}>
                <h3 className={styles.joineeTableTitle}>Joinee Details</h3>
                <Button
                  type="default"
                  icon={<DownloadOutlined />}
                  onClick={downloadJoineesExcel}
                  loading={downloadLoading}
                  className={styles.downloadButtonSecondary}
                >
                  <FaFileExcel /> Export
                </Button>
              </div>
              <Table
                dataSource={joineeData}
                rowKey="ej_id"
                pagination={{
                  pageSize: 10,
                  showSizeChanger: true,
                  showQuickJumper: true,
                  showTotal: (total, range) => `${range[0]}-${range[1]} of ${total} joinees`,
                }}
                columns={joineeColumns}
                className={styles.joineeDataTable}
                scroll={{ x: 600 }}
              />
            </div>
          </div>
        ) : (
          <div className={styles.loadingContainer}>
            <p>Loading joinee details...</p>
          </div>
        )}
      </Drawer>

      {/* Status Change Modal */}
      <Modal
        title="Change Event Status"
        visible={modalVisible}
        onOk={handleModalOk}
        onCancel={() => setModalVisible(false)}
        className={styles.statusModal}
      >
        <Form form={form} layout="vertical">
          {selectedEvent?.newStatus === "Approved" && (
            <Form.Item
              name="priority"
              label="Select Priority"
              rules={[
                {
                  required: true,
                  message: "Please select Priority",
                },
              ]}
            >
              <Select placeholder="Select Priority">
                <Select.Option value="Low">Low</Select.Option>
                <Select.Option value="High">High</Select.Option>
              </Select>
            </Form.Item>
          )}
          <Form.Item
            rules={[
              {
                required: true,
                message: "Please give remark",
              },
            ]}
            name="remark"
            label="Remark Please"
          >
            <TextArea rows={4} />
          </Form.Item>
        </Form>
      </Modal>
    </div>
  )
}

export default EventPublishedRequest
