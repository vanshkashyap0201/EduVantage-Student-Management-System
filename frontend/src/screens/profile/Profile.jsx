import { Container, Card, Row, Col, Badge, Image } from "react-bootstrap";
import { Heading } from "../../components/common/Heading";
import { BackButton } from "../../components/common/backButton";
import {
    FiMail,
    FiShield,
    FiCalendar,
    FiUser,
    FiMapPin
} from "react-icons/fi";

import "./Profile.css";

const Profile = () => {

    // Hardcoded Profile Data
    const profile = {
        name: "Amit Sharma",
        email: "amit.sharma@eduvantage.com",
        role: "Admin",
        gender: "Male",
        dateOfBirth: "15 June 1985",
        nationality: "Indian",
        phone: "9876543210",
        joinedOn: "January 15, 2024",
        photo: "https://i.pravatar.cc/300?img=12",

        address: {
            houseNo: "125",
            street: "Model Town Road",
            area: "Model Town",
            city: "Yamunanagar",
            state: "Haryana",
            pincode: "135001",
            country: "India"
        }
    };

    const address = profile.address;

    const personalDetails = [
        { label: "Name", value: profile.name || "N/A" },
        { label: "Gender", value: profile.gender || "N/A" },
        { label: "Date of Birth", value: profile.dateOfBirth || "N/A" },
        { label: "Nationality", value: profile.nationality || "N/A" },
        { label: "Phone", value: profile.phone || "N/A" }
    ];

    return (
        <>
            <BackButton />

            <Container fluid className="profile-page">

                {/* Page Heading */}
                <Heading
                    title="My Profile"
                    description="View and manage your personal information"
                />

                {/* Main Profile Card */}
                <Row>
                    <Col>
                        <Card className="profile-card border-0">
                            <Card.Body className="p-3 p-lg-4">

                                <Row className="g-4">

                                    {/* Left Section */}
                                    <Col lg={3} md={4}>
                                        <Card className="profile-sidebar border-0">

                                            <Image
                                                src={profile.photo || "https://i.pravatar.cc/300?img=12"}
                                                alt="Profile"
                                                roundedCircle
                                                className="profile-avatar"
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
                                                            <p>{profile.email || "N/A"}</p>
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
                                                                    {profile.role || "N/A"}
                                                                </Badge>
                                                            </p>
                                                        </Col>
                                                    </Row>

                                                    <Row className="account-item">
                                                        <Col xs="auto">
                                                            <FiCalendar className="account-icon" />
                                                        </Col>
                                                        <Col>
                                                            <span>Joined On</span>
                                                            <p>{profile.joinedOn || "N/A"}</p>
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

                                                {/* Personal Information */}
                                                <Card.Title className="section-heading">
                                                    <FiUser />
                                                    Personal Information
                                                </Card.Title>

                                                <Row className="profile-fields g-2">
                                                    {personalDetails.map((item) => (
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

                                                {/* Address */}
                                                <Card.Title className="section-heading address-heading">
                                                    <FiMapPin />
                                                    Address
                                                </Card.Title>

                                                <Card className="address-value border-0">
                                                    House No: {address.houseNo || "N/A"},{" "}
                                                    {address.street || "N/A"},{" "}
                                                    {address.area || "N/A"},{" "}
                                                    {address.city || "N/A"},{" "}
                                                    {address.state || "N/A"} -{" "}
                                                    {address.pincode || "N/A"},{" "}
                                                    {address.country || "N/A"}
                                                </Card>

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
