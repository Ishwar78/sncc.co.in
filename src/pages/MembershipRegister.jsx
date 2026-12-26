
import React, { useState } from "react";
import "./MembershipRegister.css";

const membershipOptions = [
  {
    value: "physician-national",
    label: "Physician - National and SAARC Countries",
    price: 5500,
  },
  {
    value: "physician-international",
    label: "Physicians (International)",
    price: 7150,
  },
  {
    value: "non-physician",
    label: "Non-Physicians (National and International)",
    price: 1650,
  },
  {
    value: "students",
    label: "Students (National and International)",
    price: 3850,
  },
];

export default function MembershipRegister() {
  const [showPassword, setShowPassword] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState("");
  const [paymentFile, setPaymentFile] = useState(null);

  const [formData, setFormData] = useState({
    email: "",
    password: "",
    credential: "",
    fullName: "",
    residentialAddress: "",
    city: "",
    state: "",
    pincode: "",
    institute: "",
    instituteAddress: "",
    designation: "",
    hospitalCity: "",
    hospitalState: "",
    hospitalPincode: "",
    whatsapp: "",
  });

  const selectedMembership = membershipOptions.find(
    (item) => item.value === selectedCategory
  );

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleFileChange = (e) => {
    const file = e.target.files[0];

    if (!file) return;

    const allowedTypes = ["image/jpeg", "image/png", "image/jpg", "application/pdf"];

    if (!allowedTypes.includes(file.type)) {
      alert("Please upload JPG, PNG or PDF file.");
      e.target.value = "";
      return;
    }

    if (file.size > 5 * 1024 * 1024) {
      alert("File size should not exceed 5 MB.");
      e.target.value = "";
      return;
    }

    setPaymentFile(file);
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!selectedCategory) {
      alert("Please select your membership category.");
      return;
    }

    if (!formData.credential) {
      alert("Please select your credential.");
      return;
    }

    if (!paymentFile) {
      alert("Please upload your payment screenshot.");
      return;
    }

    const submitData = new FormData();

    Object.entries(formData).forEach(([key, value]) => {
      submitData.append(key, value);
    });

    submitData.append("membershipCategory", selectedCategory);
    submitData.append("membershipFee", selectedMembership.price);
    submitData.append("paymentScreenshot", paymentFile);

    // Connect your backend API here.
    console.log("Membership Form Data:", formData);
    console.log("Membership Category:", selectedCategory);
    console.log("Membership Fee:", selectedMembership.price);
    console.log("Payment File:", paymentFile);

    alert("Form validated successfully. Connect your payment and registration API to complete registration.");
  };

  return (
    <main className="membership-page">

      <div className="membership-container">

        {/* FORM HEADER */}
        <div className="membership-header">
          <span className="membership-header-tag">
            SOCIETY OF NEUROCRITICAL CARE · INDIA
          </span>

          <h1>SNCC Membership Form</h1>

          <div className="membership-header-line"></div>

          <p>
            Please fill the below details for being an SNCC Member.
          </p>

          <p className="membership-note">
            Note: Upload the screenshot of the payment for SNCC membership.
          </p>
        </div>

        <form onSubmit={handleSubmit} className="membership-form">

          <div className="membership-grid">

            {/* LEFT COLUMN */}
            <div className="membership-column">

              <div className="membership-field">
                <label htmlFor="email">Email <span>*</span></label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="membership-field">
                <label htmlFor="password">Password <span>*</span></label>

                <div className="membership-password-wrap">
                  <input
                    type={showPassword ? "text" : "password"}
                    id="password"
                    name="password"
                    placeholder="New Password"
                    value={formData.password}
                    onChange={handleChange}
                    minLength={6}
                    required
                  />

                  <button
                    type="button"
                    className="membership-eye-btn"
                    onClick={() => setShowPassword(!showPassword)}
                    aria-label={showPassword ? "Hide password" : "Show password"}
                  >
                    {showPassword ? "🙈" : "👁"}
                  </button>
                </div>
              </div>

              {/* CREDENTIAL */}
              <div className="membership-field">
                <label>Credential <span>*</span></label>

                <div className="membership-radio-list">
                  {["Dr", "Mr", "Ms"].map((item) => (
                    <label className="membership-radio" key={item}>
                      <input
                        type="radio"
                        name="credential"
                        value={item}
                        checked={formData.credential === item}
                        onChange={handleChange}
                        required
                      />
                      <span>{item}</span>
                    </label>
                  ))}
                </div>
              </div>

              {/* MEMBERSHIP CATEGORY */}
              <div className="membership-field membership-category-field">
                <label>Category Membership <span>*</span></label>

                <div className="membership-radio-list">
                  {membershipOptions.map((item) => (
                    <label className="membership-radio" key={item.value}>
                      <input
                        type="radio"
                        name="membershipCategory"
                        value={item.value}
                        checked={selectedCategory === item.value}
                        onChange={(e) => setSelectedCategory(e.target.value)}
                        required
                      />

                      <span>
                        {item.label} - {item.price}/-
                      </span>
                    </label>
                  ))}
                </div>

                {selectedMembership && (
                  <div className="membership-fee-box">
                    <span>Selected Membership Fee</span>
                    <strong>₹{selectedMembership.price.toLocaleString("en-IN")}/-</strong>
                  </div>
                )}
              </div>

              <div className="membership-field">
                <label htmlFor="fullName">
                  Full Name (Without Prefix) <span>*</span>
                </label>

                <input
                  type="text"
                  id="fullName"
                  name="fullName"
                  value={formData.fullName}
                  onChange={handleChange}
                  required
                />
              </div>

              {/* ADDRESS DETAILS */}
              <div className="membership-subheading">
                <h2>Address Details</h2>
                <span></span>
              </div>

              <div className="membership-field">
                <label htmlFor="residentialAddress">
                  Residential Address <span>*</span>
                </label>

                <textarea
                  id="residentialAddress"
                  name="residentialAddress"
                  rows="3"
                  value={formData.residentialAddress}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="membership-field">
                <label htmlFor="city">City <span>*</span></label>

                <input
                  type="text"
                  id="city"
                  name="city"
                  value={formData.city}
                  onChange={handleChange}
                  required
                />
              </div>

            </div>

            {/* RIGHT COLUMN */}
            <div className="membership-column">

              <div className="membership-field">
                <label htmlFor="state">State <span>*</span></label>

                <input
                  type="text"
                  id="state"
                  name="state"
                  value={formData.state}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="membership-field">
                <label htmlFor="pincode">Pincode <span>*</span></label>

                <input
                  type="text"
                  id="pincode"
                  name="pincode"
                  inputMode="numeric"
                  maxLength="10"
                  value={formData.pincode}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="membership-field">
                <label htmlFor="institute">Institute <span>*</span></label>

                <input
                  type="text"
                  id="institute"
                  name="institute"
                  value={formData.institute}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="membership-field">
                <label htmlFor="instituteAddress">
                  Institute/Hospital Address <span>*</span>
                </label>

                <textarea
                  id="instituteAddress"
                  name="instituteAddress"
                  rows="2"
                  value={formData.instituteAddress}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="membership-field">
                <label htmlFor="designation">
                  Designation <span>*</span>
                </label>

                <input
                  type="text"
                  id="designation"
                  name="designation"
                  value={formData.designation}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="membership-field">
                <label htmlFor="hospitalCity">
                  Hospital City <span>*</span>
                </label>

                <input
                  type="text"
                  id="hospitalCity"
                  name="hospitalCity"
                  value={formData.hospitalCity}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="membership-field">
                <label htmlFor="hospitalState">
                  Hospital State <span>*</span>
                </label>

                <input
                  type="text"
                  id="hospitalState"
                  name="hospitalState"
                  value={formData.hospitalState}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="membership-field">
                <label htmlFor="hospitalPincode">
                  Hospital PinCode <span>*</span>
                </label>

                <input
                  type="text"
                  id="hospitalPincode"
                  name="hospitalPincode"
                  inputMode="numeric"
                  maxLength="10"
                  value={formData.hospitalPincode}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="membership-field">
                <label htmlFor="whatsapp">
                  WhatsApp Number <span>*</span>
                </label>

                <input
                  type="tel"
                  id="whatsapp"
                  name="whatsapp"
                  inputMode="tel"
                  value={formData.whatsapp}
                  onChange={handleChange}
                  required
                />
              </div>

            </div>
          </div>

        

          {/* TOTAL FEE */}
          {selectedMembership && (
            <div className="membership-total">
              <span>Total Membership Fee</span>
              <strong>
                ₹{selectedMembership.price.toLocaleString("en-IN")}/-
              </strong>
            </div>
          )}

          {/* SUBMIT */}
          <div className="membership-submit-area">
            <button type="submit" className="membership-submit-btn">
              Pay & Submit
              <span>→</span>
            </button>

            <p>
              Please verify all details before submitting your application.
            </p>
          </div>

        </form>
      </div>
    </main>
  );
}
