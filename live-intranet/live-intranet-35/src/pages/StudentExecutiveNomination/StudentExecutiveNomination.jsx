import React, { useState, useEffect } from "react";
import { notification, Checkbox, Select, Rate, Upload, Button, Input, Form, Divider, Card, Space } from "antd";
import { UploadOutlined, FilePdfOutlined, PlusOutlined, MinusCircleOutlined } from "@ant-design/icons";
import cuimg from "../../assets/images/cuimg.png";
import oaaLogo from "../../assets/images/LOGO OAA Black.png";
import styles from "./StudentExecutiveNomination.module.css";
import axios from "axios";
import apiClient from "../../config/apiClient";

const { Option } = Select;
const { TextArea } = Input;

const StudentCoordinatorNomination = ({ onShowLogin }) => {
    const [form] = Form.useForm();
    const [loading, setLoading] = useState(false);
    const [submitted, setSubmitted] = useState(false);
    const [totalScore, setTotalScore] = useState(0);

    // Mocking role for internal fields visibility
    const user = JSON.parse(localStorage.getItem("user"));
    const isAdminOrOAA = user?.role_name === "Admin" || user?.role_name === "OAA Internal";

    const [departments, setDepartments] = useState([]);

    useEffect(() => {
        const fetchDepts = async () => {
            try {
                const response = await apiClient.get("/departments/");
                setDepartments(response.data);
            } catch (error) {
                console.error("Error fetching departments:", error);
            }
        };
        fetchDepts();
    }, []);

    const normFile = (e) => {
        if (Array.isArray(e)) {
            return e;
        }
        return e?.fileList;
    };

    const handleValuesChange = (_, allValues) => {
        if (isAdminOrOAA) {
            const scoreLeadership = Number(allValues.internalScoreLeadership) || 0;
            const scoreGov = Number(allValues.internalScoreGov) || 0;
            const scoreVision = Number(allValues.internalScoreVision) || 0;
            const scoreNeutrality = Number(allValues.internalScoreNeutrality) || 0;
            const scoreInterview = Number(allValues.internalScoreInterview) || 0;
            setTotalScore(scoreLeadership + scoreGov + scoreVision + scoreNeutrality + scoreInterview);
        }
    };

    const onFinish = async (values) => {
        setLoading(true);
        try {
            const formData = new FormData();

            // Mapping fields to backend
            formData.append("candidate_name", values.fullName);
            formData.append("uid", values.regNumber);
            formData.append("email", values.email);
            formData.append("phone", values.contact);
            formData.append("department", values.departmentId);
            formData.append("course", values.course);
            formData.append("cgpa", values.cgpa);
            formData.append("gender", values.gender);
            formData.append("linkedin", values.linkedin);
            formData.append("residency", values.residency);
            formData.append("graduation_year", values.graduationYear);

            if (values.sopFile?.[0]?.originFileObj) {
                formData.append("sop_file", values.sopFile[0].originFileObj);
            }


            if (values.resumeFile?.[0]?.originFileObj) {
                formData.append("resume_file", values.resumeFile[0].originFileObj);
            }

            // Multiple leadership roles
            formData.append("leadership_experience", JSON.stringify(values.leadershipRoles));

            // Strategic Vision
            formData.append("strategic_vision", values.visionImprovements);
            formData.append("neutrality_strategy", values.visionNeutrality);
            formData.append("collaboration_strategy", values.visionCollaboration);

            // Commitments
            formData.append("training_commitment", values.declareTraining);
            formData.append("availability_commitment", values.declareOneYear);

            const response = await axios.post("https://nomination-backend-daa-79do.vercel.app/api/nomination", formData, {
                headers: { 'Content-Type': 'multipart/form-data' }
            });

            if (response.status === 201 || response.status === 200) {
                setLoading(false);
                setSubmitted(true);
                notification.success({
                    message: "Application Submitted Successfully",
                    description: `Your nomination for Student Coordinator has been recorded.`,
                });
            }
        } catch (error) {
            setLoading(false);
            console.error("Submission error:", error);
            notification.error({
                message: "Submission Failed",
                description: error.response?.data ? JSON.stringify(error.response.data) : (error.message || "An error occurred while submitting the form."),
            });
        }
    };

    if (submitted) {
        return (
            <div className={styles.container}>
                <div className={styles.confirmationCard}>
                    <h2>Thank you for applying!</h2>
                    <p>
                        Thank you for applying for the <strong>Student Coordinator – Core Group</strong> position under the Office of Academic Affairs.
                        Shortlisted candidates will be informed via official university email for the interview process.
                    </p>
                    <Button type="primary" onClick={() => window.location.href = "/"}>Go to Home</Button>
                </div>
            </div>
        );
    }

    return (
        <div className={styles.container}>
            <Card className={styles.formCard}>
                <div className={styles.header}>
                    <div className={styles.logosContainer}>
                        <img src={cuimg} alt="University Logo" className={styles.logo} />
                        <img src={oaaLogo} alt="OAA Logo" className={styles.oaaLogo} />
                    </div>
                    <h1>Office of Academic Affairs (OAA)</h1>
                    <h2>Nomination Form – Student Coordinator (Core Group - Co-Curricular Activities)</h2>
                </div>

                <div className={styles.section}>
                    <h3>Short Role Description</h3>
                    <p>
                        The Student Coordinator is a pivotal leadership role within the University's Co-Curricular ecosystem.
                        Selected coordinators will oversee the strategic growth of clubs, ensure policy compliance, and foster a collaborative environment.
                        <strong> Mandatory:</strong> If selected, you must relinquish any current club leadership roles and commit to one academic year, including a mandatory one-month training program.
                    </p>
                </div>

                <div className={styles.notesBox}>
                    <h4>Mandatory Eligibility Criteria</h4>
                    <ul>
                        <li>Only Final or Pre-Final Year students (Graduating 2027 or 2028) are eligible.</li>
                        <li>Proven leadership experience in university clubs, organizations, or major initiatives.</li>
                        <li>Maintain strict neutrality across all student bodies and domains.</li>
                        <li>Agreement to undergo a one-month intensive leadership training program.</li>
                        <li>Commitment to the role for the entire academic year.</li>
                    </ul>
                </div>

                <Form
                    form={form}
                    layout="vertical"
                    onFinish={onFinish}
                    onValuesChange={handleValuesChange}
                    className={styles.nominationForm}
                    initialValues={{
                        graduationYear: "2027",
                        leadershipRoles: [{ role: "Secretary" }]
                    }}
                >
                    <Divider orientation="left">A. Personal Information</Divider>
                    <div className={styles.formGrid}>
                        <Form.Item label="Full Name" name="fullName" rules={[{ required: true }]}>
                            <Input placeholder="Enter full name" />
                        </Form.Item>
                        <Form.Item label="UID" name="regNumber" rules={[{ required: true }]}>
                            <Input placeholder="Enter UID" />
                        </Form.Item>
                        <Form.Item label="Course / Program" name="course" rules={[{ required: true }]}>
                            <Input placeholder="e.g. B.Tech CSE" />
                        </Form.Item>
                        <Form.Item label="Department" name="departmentId" rules={[{ required: true }]}>
                            <Select placeholder="Select department">
                                {departments.map(dept => (
                                    <Option key={dept.dept_id} value={dept.dept_id}>{dept.dept_name}</Option>
                                ))}
                            </Select>
                        </Form.Item>
                        <Form.Item label="Current CGPA" name="cgpa" rules={[{ required: true }]}>
                            <Input type="number" step="0.01" min="0" max="10" placeholder="e.g. 8.5" />
                        </Form.Item>
                        <Form.Item label="Expected Graduation Year" name="graduationYear" rules={[{ required: true }]}>
                            <Select>
                                <Option value="2027">2027 (Pre-Final)</Option>
                                <Option value="2028">2028 (Final)</Option>
                            </Select>
                        </Form.Item>
                        <Form.Item label="Gender" name="gender" rules={[{ required: true }]}>
                            <Select placeholder="Select Gender">
                                <Option value="Male">Male</Option>
                                <Option value="Female">Female</Option>
                                <Option value="Other">Other</Option>
                            </Select>
                        </Form.Item>
                        <Form.Item label="Residency Status" name="residency" rules={[{ required: true }]}>
                            <Select placeholder="Select Status">
                                <Option value="Hosteler">Hosteler</Option>
                                <Option value="Day Scholar">Day Scholar</Option>
                            </Select>
                        </Form.Item>
                        <Form.Item label="University Email ID" name="email" rules={[{ required: true, type: 'email' }]}>
                            <Input placeholder="university@email.com" />
                        </Form.Item>
                        <Form.Item label="Contact Number" name="contact" rules={[{ required: true }]}>
                            <Input placeholder="Enter mobile number" />
                        </Form.Item>
                        <Form.Item label="LinkedIn Profile URL" name="linkedin" rules={[{ required: true, type: 'url' }]}>
                            <Input placeholder="https://linkedin.com/in/username" />
                        </Form.Item>
                    </div>

                    <Divider orientation="left">B. Leadership Experience</Divider>
                    <Form.List name="leadershipRoles">
                        {(fields, { add, remove }) => (
                            <>
                                {fields.map(({ key, name, ...restField }) => (
                                    <div key={key} style={{ marginBottom: 16, width: '100%' }}>
                                        <Card size="small" style={{ width: '100%' }} title={`Leadership Role #${name + 1}`} extra={fields.length > 1 && <MinusCircleOutlined onClick={() => remove(name)} />}>
                                            <div className={styles.formGrid}>
                                                <Form.Item
                                                    {...restField}
                                                    name={[name, 'orgName']}
                                                    label="Organization / Club Name"
                                                    rules={[{ required: true, message: 'Missing organization name' }]}
                                                >
                                                    <Input placeholder="Entity Name" />
                                                </Form.Item>
                                                <Form.Item
                                                    {...restField}
                                                    name={[name, 'role']}
                                                    label="Position Held"
                                                    rules={[{ required: true, message: 'Missing position' }]}
                                                >
                                                    <Select placeholder="Select Position">
                                                        <Option value="President">President</Option>
                                                        <Option value="Vice President">Vice President</Option>
                                                        <Option value="Secretary">Secretary</Option>
                                                        <Option value="Joint Secretary">Joint Secretary</Option>
                                                        <Option value="Core Member">Core Member</Option>
                                                        <Option value="Event Lead">Event Lead</Option>
                                                        <Option value="Other">Other</Option>
                                                    </Select>
                                                </Form.Item>
                                                <Form.Item
                                                    {...restField}
                                                    name={[name, 'duration']}
                                                    label="Leadership Duration"
                                                    rules={[{ required: true, message: 'Missing duration' }]}
                                                >
                                                    <Input placeholder="e.g. Aug 2023 - May 2024" />
                                                </Form.Item>
                                            </div>
                                            <Form.Item
                                                {...restField}
                                                name={[name, 'initiatives']}
                                                label="Major Initiatives / Events Led"
                                                rules={[{ required: true, message: 'Missing initiatives' }]}
                                            >
                                                <TextArea rows={2} placeholder="Briefly describe your contributions..." />
                                            </Form.Item>
                                        </Card>
                                    </div>
                                ))}
                                <Form.Item>
                                    <Button type="dashed" onClick={() => add()} block icon={<PlusOutlined />}>
                                        Add Another Leadership Role
                                    </Button>
                                </Form.Item>
                            </>
                        )}
                    </Form.List>

                    <Divider orientation="left">C. Strategic Vision for Club Ecosystem</Divider>
                    <Form.Item label="Proposed Improvements for CU Club Ecosystem" name="visionImprovements" rules={[{ required: true }]}>
                        <TextArea rows={3} placeholder="Describe 2-3 key improvements you would implement..." />
                    </Form.Item>
                    <Form.Item label="Strategy for Ensuring Fairness & Neutrality" name="visionNeutrality" rules={[{ required: true }]}>
                        <TextArea rows={3} placeholder="How will you handle conflicting interests between student bodies?" />
                    </Form.Item>
                    <Form.Item label="Strategy for Enhancing Collaboration Between Domains" name="visionCollaboration" rules={[{ required: true }]}>
                        <TextArea rows={3} placeholder="How will you foster inter-disciplinary events/projects?" />
                    </Form.Item>

                    <Divider orientation="left">D. Statement of Purpose (SOP)</Divider>
                    <Form.Item
                        label={
                            <span>
                                Upload SOP (PDF only) -
                                <a href="/formats/SOP_Format_Student_Coordinator.pdf" target="_blank" rel="noopener noreferrer" style={{ marginLeft: '5px' }}>
                                    Download SOP Format
                                </a>
                            </span>
                        }
                        name="sopFile"
                        valuePropName="fileList"
                        getValueFromEvent={normFile}
                        rules={[{ required: true, message: 'Please upload your SOP PDF' }]}
                        extra="Include: Motivation, Understanding of Neutrality, Vision for CU Clubs, and Collaboration Strategy. Ensure strict adherence to the defined format."
                    >
                        <Upload accept=".pdf" maxCount={1} beforeUpload={() => false}>
                            <Button icon={<UploadOutlined />}>Select PDF File</Button>
                        </Upload>
                    </Form.Item>


                    <Divider orientation="left">E. Professional Resume</Divider>
                    <Form.Item
                        label="Upload Professional Resume (PDF format)"
                        name="resumeFile"
                        valuePropName="fileList"
                        getValueFromEvent={normFile}
                        rules={[{ required: true, message: 'Please upload your resume in PDF format' }]}
                    >
                        <Upload accept=".pdf" maxCount={1} beforeUpload={() => false}>
                            <Button icon={<UploadOutlined />}>Upload PDF</Button>
                        </Upload>
                    </Form.Item>

                    <Divider orientation="left">F. Rate Yourself</Divider>
                    <div className={styles.skillGrid}>
                        <Form.Item label="Strategic Planning" name="skillStrategy"><Rate /></Form.Item>
                        <Form.Item label="Policy Understanding" name="skillPolicy"><Rate /></Form.Item>
                        <Form.Item label="Emotional Intelligence" name="skillEQ"><Rate /></Form.Item>
                        <Form.Item label="Professional Documentation" name="skillDoc"><Rate /></Form.Item>
                        <Form.Item label="Team Collaboration" name="skillTeam"><Rate /></Form.Item>
                    </div>

                    <Divider orientation="left">G. Commitment & Availability</Divider>
                    <div className={styles.checkboxGroup}>
                        <Form.Item
                            name="declareOneYear"
                            valuePropName="checked"
                            rules={[{ validator: (_, value) => value ? Promise.resolve() : Promise.reject(new Error('Required')) }]}
                        >
                            <Checkbox>I confirm my commitment to this role for the entire academic year.</Checkbox>
                        </Form.Item>
                        <Form.Item
                            name="declareTraining"
                            valuePropName="checked"
                            rules={[{ validator: (_, value) => value ? Promise.resolve() : Promise.reject(new Error('Required')) }]}
                        >
                            <Checkbox>I agree to attend the mandatory one-month leadership training program.</Checkbox>
                        </Form.Item>
                        <Form.Item
                            name="declareRelinquish"
                            valuePropName="checked"
                            rules={[{ validator: (_, value) => value ? Promise.resolve() : Promise.reject(new Error('Required')) }]}
                        >
                            <Checkbox>I confirm that if selected, I will relinquish any current club leadership roles.</Checkbox>
                        </Form.Item>
                        <Form.Item
                            name="declareNeutrality"
                            valuePropName="checked"
                            rules={[{ validator: (_, value) => value ? Promise.resolve() : Promise.reject(new Error('Required')) }]}
                        >
                            <Checkbox>I confirm my adherence to neutrality and university ethical standards.</Checkbox>
                        </Form.Item>
                    </div>


                    <div className={styles.submitSection}>
                        <Button type="primary" htmlType="submit" size="large" loading={loading} className={styles.submitBtn}>
                            Submit Nomination
                        </Button>
                    </div>
                </Form>
            </Card>
        </div>
    );
};

export default StudentCoordinatorNomination;
