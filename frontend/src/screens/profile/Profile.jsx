import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Container, Card, Row, Col, Badge, Image, Alert, Spinner } from "react-bootstrap";
import { Heading } from "../../components/common/Heading";
import { BackButton } from "../../components/common/backButton";
import { fetchProfileData } from "../../Store/dataThunk";
import { FiMail, FiShield, FiCalendar, FiUser, FiMapPin, FiBriefcase, FiBookOpen } from "react-icons/fi";
import "./Profile.css";

const formatDate = (date) => {
    if (!date) return "N/A";

    return new Date(date).toLocaleDateString("en-IN", {
        day: "2-digit",
        month: "long",
        year: "numeric"
    });
};

const Profile = () => {
    const dispatch = useDispatch();

    const profile = useSelector((state) => state.data.profile);

    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    useEffect(() => {
        const loadProfile = async () => {
            try {
                setLoading(true);
                setError("");
                await dispatch(fetchProfileData());
            } catch (error) {
                setError(
                    error.response?.data?.message ||
                    "Failed to load profile"
                );
            } finally {
                setLoading(false);
            }
        };

        loadProfile();
    }, [dispatch]);

    // Profile data from backend response
    const details = profile?.details || {};

    const personalInfo = details;
    const accountInfo = profile || {};
    const address = details.address || {};
    const professionalInfo = details;
    const academicInfo = details;

    const role = profile?.role;
    const profileType = profile?.profileType;

    // Personal Details
    const personalDetails = [
        { label: "Name", value: personalInfo.name },
        { label: "Gender", value: personalInfo.gender },
        {
            label: "Date of Birth",
            value: personalInfo.dateOfBirth
                ? formatDate(personalInfo.dateOfBirth)
                : "N/A"
        },
        { label: "Nationality", value: personalInfo.nationality },
        { label: "Phone", value: personalInfo.phone },
        { label: "Blood Group", value: personalInfo.bloodGroup },
        { label: "Category", value: personalInfo.category }
    ].filter((item) => item.value);

    // Professional Details
    const professionalDetails = [
        { label: "Employee ID", value: professionalInfo.employeeId },
        { label: "Department", value: professionalInfo.department },
        { label: "Designation", value: professionalInfo.designation },
        { label: "Qualification", value: professionalInfo.qualification },
        { label: "Specialization", value: professionalInfo.specialization },
        {
            label: "Experience",
            value: professionalInfo.experience !== undefined
                ? `${professionalInfo.experience} Years`
                : null
        },
        {
            label: "Joining Date",
            value: professionalInfo.joiningDate
                ? formatDate(professionalInfo.joiningDate)
                : "N/A"
        },
        { label: "Status", value: professionalInfo.status }
    ].filter((item) => item.value);

    // Academic Details
    const academicDetails = [
        { label: "Admission Number", value: academicInfo.admissionNumber },
        { label: "Roll Number", value: academicInfo.rollNumber },
        { label: "Course", value: academicInfo.course },
        { label: "Department", value: academicInfo.department },
        { label: "Semester", value: academicInfo.semester },
        { label: "Section", value: academicInfo.section },
        {
            label: "Admission Date",
            value: academicInfo.admissionDate
                ? formatDate(academicInfo.admissionDate)
                : "N/A"
        },
        { label: "Status", value: academicInfo.status }
    ].filter((item) => item.value);

    // Address
    const addressParts = [
        address.houseNo && `House No: ${address.houseNo}`,
        address.street,
        address.area,
        address.city,
        address.district,
        address.state,
        address.pincode,
        address.country
    ].filter(Boolean);

    // Reusable Details Section
    const DetailsSection = ({ title, icon, details }) => (
        <>
            <Card.Title className="section-heading">
                {icon}
                {title}
            </Card.Title>

            <Row className="profile-fields g-2">
                {details.map((item) => (
                    <Col xs={12} key={item.label}>
                        <Row className="align-items-center g-2">
                            <Col sm={3}>
                                <label>{item.label}</label>
                            </Col>

                            <Col sm={8}>
                                <Card className="field-value border-0">
                                    {item.value}
                                </Card>
                            </Col>
                        </Row>
                    </Col>
                ))}
            </Row>
        </>
    );

    // Loading
    if (loading) {
        return (
            <>
                <BackButton />
                <Container fluid className="profile-page">
                    <Heading
                        title="My Profile"
                        description="View and manage your personal information"
                    />

                    <div className="text-center py-5">
                        <Spinner animation="border" />
                        <p className="mt-2">Loading profile...</p>
                    </div>
                </Container>
            </>
        );
    }

    // Error
    if (error) {
        return (
            <>
                <BackButton />
                <Container fluid className="profile-page">
                    <Heading
                        title="My Profile"
                        description="View and manage your personal information"
                    />
                    <Alert variant="danger">{error}</Alert>
                </Container>
            </>
        );
    }

    return (
        <>
            <BackButton />

            <Container fluid className="profile-page">
                <Heading
                    title="My Profile"
                    description="View and manage your personal information"
                />

                <Row>
                    <Col>
                        <Card className="profile-card border-0">
                            <Card.Body className="p-3 p-lg-4">
                                <Row className="g-4">

                                    {/* Left Section */}
                                    <Col lg={3} md={4}>
                                        <Card className="profile-sidebar border-0">

                                            {/* Profile Image */}
                                            <Image
                                                src={
                                                    personalInfo.photo ||
                                                    "https://static.vecteezy.com/system/resources/previews/046/010/545/non_2x/user-icon-simple-design-free-vector.jpg"
                                                }
                                                alt="Profile"
                                                roundedCircle
                                                className="profile-avatar"
                                                onError={(e) => {
                                                    e.target.onerror = null;
                                                    e.target.src =
                                                        "https://clipart-library.com/images/zcXoXpjqi.png";
                                                }}
                                            />

                                            {/* Account Details */}
                                            <Card className="account-details border-0">
                                                <Card.Body>
                                                    <Card.Title className="account-title">
                                                        Account Details
                                                    </Card.Title>

                                                    <Row className="account-item">
                                                        <Col xs="auto">
                                                            <FiMail className="account-icon" />
                                                        </Col>
                                                        <Col>
                                                            <span>Email</span>
                                                            <p>
                                                                {accountInfo.email || "N/A"}
                                                            </p>
                                                        </Col>
                                                    </Row>

                                                    <Row className="account-item">
                                                        <Col xs="auto">
                                                            <FiShield className="account-icon" />
                                                        </Col>
                                                        <Col>
                                                            <span>Role</span>
                                                            <p>
                                                                <Badge className="role-badge">
                                                                    {role || "N/A"}
                                                                </Badge>
                                                            </p>
                                                        </Col>
                                                    </Row>

                                                    <Row className="account-item">
                                                        <Col xs="auto">
                                                            <FiBriefcase className="account-icon" />
                                                        </Col>
                                                        <Col>
                                                            <span>Account Type</span>
                                                            <p>
                                                                {profileType || "N/A"}
                                                            </p>
                                                        </Col>
                                                    </Row>

                                                    <Row className="account-item">
                                                        <Col xs="auto">
                                                            <FiCalendar className="account-icon" />
                                                        </Col>
                                                        <Col>
                                                            <span>Joined On</span>
                                                            <p>
                                                                {formatDate(
                                                                    accountInfo.accountCreatedAt
                                                                )}
                                                            </p>
                                                        </Col>
                                                    </Row>
                                                </Card.Body>
                                            </Card>
                                        </Card>
                                    </Col>

                                    {/* Right Section */}
                                    <Col lg={9} md={8}>
                                        <Card className="personal-section border-0">
                                            <Card.Body className="p-0">

                                                {/* Admin Message */}
                                                {profileType === "Administrative Only" && (
                                                    <Alert variant="info">
                                                        <strong>System Administrator</strong>
                                                        <p className="mb-0 mt-1">
                                                            This account has administrative
                                                            access and is not registered
                                                            as teaching staff.
                                                        </p>
                                                    </Alert>
                                                )}

                                                {/* Personal Information */}
                                                {personalDetails.length > 0 && (
                                                    <DetailsSection
                                                        title="Personal Information"
                                                        icon={<FiUser />}
                                                        details={personalDetails}
                                                    />
                                                )}

                                                {/* Address */}
                                                {addressParts.length > 0 && (
                                                    <>
                                                        <Card.Title className="section-heading address-heading">
                                                            <FiMapPin />
                                                            Address
                                                        </Card.Title>

                                                        <Card className="address-value border-0">
                                                            {addressParts.join(", ")}
                                                        </Card>
                                                    </>
                                                )}

                                                {/* Professional Information */}
                                                {role !== "Student" &&
                                                    professionalDetails.length > 0 && (
                                                        <div className="mt-4">
                                                            <DetailsSection
                                                                title="Professional Information"
                                                                icon={<FiBriefcase />}
                                                                details={professionalDetails}
                                                            />
                                                        </div>
                                                    )}

                                                {/* Academic Information */}
                                                {role === "Student" &&
                                                    academicDetails.length > 0 && (
                                                        <div className="mt-4">
                                                            <DetailsSection
                                                                title="Academic Information"
                                                                icon={<FiBookOpen />}
                                                                details={academicDetails}
                                                            />
                                                        </div>
                                                    )}

                                                {/* Parent Details */}
                                                {details.parents?.length > 0 && (
                                                    <div className="mt-4">
                                                        <Card.Title className="section-heading">
                                                            <FiUser />
                                                            Parent / Guardian Details
                                                        </Card.Title>

                                                        {details.parents.map((parent, index) => (
                                                            <Card
                                                                key={index}
                                                                className="field-value border-0 mb-2"
                                                            >
                                                                <strong>{parent.name}</strong>
                                                                <p className="mb-1">
                                                                    Relation: {parent.relation}
                                                                </p>
                                                                <p className="mb-0">
                                                                    Phone: {parent.phone}
                                                                </p>
                                                            </Card>
                                                        ))}
                                                    </div>
                                                )}

                                            </Card.Body>
                                        </Card>
                                    </Col>

                                </Row>
                            </Card.Body>
                        </Card>
                    </Col>
                </Row>
            </Container>
        </>
    );
};

export default Profile;
