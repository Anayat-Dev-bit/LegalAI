import React, { useState } from "react";
// import { Toaster, toast } from "react-hot-toast";
// import Skeleton from "@mui/material/Skeleton";

const Pricing = () => {
  const [planType, setPlanType] = useState("monthly");
  const [hoveredCard, setHoveredCard] = useState<string | null>(null);

  const dummyPricingData = [
    {
      plan_id: "1",
      plane_name_ui: "Basic Plan",
      price: "$10/month",
      discount: "",
      health_dashboard: "Access to Health Dashboard",
      notifications_alerts: "Email Notifications & Alerts",
      file_upload: "5 files",
      file_size: "Up to 10MB per file",
      report_generation: "Basic Report Generation",
      medical_chatbot: "Limited Medical Chatbot Access",
      expiry_date: "30 days",
      price_id: "price_1",
    },
    {
      plan_id: "2",
      plane_name_ui: "Pro Plan",
      price: "$25/month",
      discount: "Save 20%",
      health_dashboard: "Advanced Health Dashboard",
      notifications_alerts: "SMS & Email Notifications",
      file_upload: "20 files",
      file_size: "Up to 50MB per file",
      report_generation: "Advanced Report Generation",
      medical_chatbot: "Full Medical Chatbot Access",
      expiry_date: "30 days",
      price_id: "price_2",
    },
    {
      plan_id: "3",
      plane_name_ui: "Enterprise Plan",
      price: "$50/month",
      discount: "Save 30%",
      health_dashboard: "Full Health Dashboard",
      notifications_alerts: "All Notifications & Alerts",
      file_upload: "Unlimited files",
      file_size: "Up to 100MB per file",
      report_generation: "Unlimited Report Generation",
      medical_chatbot: "Full Medical Chatbot Access",
      expiry_date: "30 days",
      price_id: "price_3",
    },
  ];

  const handlePlanChange = (type: string) => {
    setPlanType(type);
  };

  const getButtonStyle = (type: string) => ({
    backgroundColor: planType === type ? "#111827" : "#f3f4f6",
    color: planType === type ? "white" : "#111827",
    transform: planType === type ? "scale(1.1)" : "scale(1)",
    transition: "transform 0.3s ease",
    fontWeight: planType === type ? "bold" : "normal",
  });

  const handleSubmit = (price_id: string, title: string) => {
    // toast.success(`Selected Plan: ${title} (Price ID: ${price_id})`);
    // Add your payment logic here
  };

  return (
    <div>
      <div className="flex flex-col mt-2 p-3 p-md-5 justify-center items-center">
        <section
          style={{
            backgroundColor: "white",
            marginTop: "-30px",
            width: "100%",
          }}
        >
          <div>
            <div
              className="row justify-content-center"
              style={{ padding: "20px", margin: "20px 0", maxWidth: "1200px" }}
            >
              <div>
                <div className="section__header">
                  <h3 style={{ marginBottom: "10px" }} className="h3">
                    Pricing Plan
                  </h3>
                  <h6 style={{ color: "#6b7280" }} className="h6">
                    Choose a Plan That Works for You!
                  </h6>
                </div>
              </div>
            </div>

            <div
              className="w-full flex flex-col items-center"
              style={{
                marginTop: "-40px",
                padding: "20px",
                margin: "20px 0",
                maxWidth: "1200px",
              }}
            >
              <div className="d-flex flex-wrap justify-content-center gap-3">
                <button
                  onClick={() => handlePlanChange("monthly")}
                  style={getButtonStyle("monthly")}
                  className="btn me-2"
                >
                  Monthly Plan
                </button>
                <button
                  onClick={() => handlePlanChange("yearly")}
                  style={getButtonStyle("yearly")}
                  className="btn me-2"
                >
                  Yearly Plan
                </button>
              </div>
            </div>

            <div
              className="row justify-content-center w-100 items-gap gap-3"
              style={{ maxWidth: "1300px" }}
            >
              {dummyPricingData.map((plan, index) => (
                <div
                  key={plan.plan_id}
                  className="col-12 col-md-6 col-xl-4 d-flex justify-content-center"
                >
                  <div
                    className="pricing-two__single wow fadeInUp"
                    data-wow-duration="600ms"
                    data-wow-delay="1200ms"
                    style={{
                      backgroundColor: "white",
                      border: "1px solid #e0e0e0",
                      borderRadius: "15px",
                      padding: "20px",
                      transition: "transform 0.3s ease, box-shadow 0.3s ease",
                      transform:
                        hoveredCard === plan.plan_id
                          ? "translateY(-5px)"
                          : "none",
                      boxShadow:
                        hoveredCard === plan.plan_id
                          ? "0 4px 20px rgba(0, 0, 0, 0.1)"
                          : "0 2px 10px rgba(0, 0, 0, 0.05)",
                      minHeight: "450px",
                      display: "flex",
                      flexDirection: "column",
                      justifyContent: "space-between",
                      width: "100%",
                      margin: "20px 0",
                      zIndex: hoveredCard === plan.plan_id ? 1 : 0,
                    }}
                    onMouseEnter={() => setHoveredCard(plan.plan_id)}
                    onMouseLeave={() => setHoveredCard(null)}
                  >
                    <div>
                      <h5
                        className={`h5 text-center ${
                          index === 0 ? "pri" : "tri"
                        }`}
                      >
                        {plan.plane_name_ui}
                      </h5>
                      <h2
                        className="h2 title text-center"
                        style={{ color: "#111827", margin: "15px 0" }}
                      >
                        {plan.price}
                        {plan.discount && (
                          <span
                            style={{
                              fontSize: "20px",
                              color: "#10b981",
                              marginLeft: "8px",
                              fontWeight: "700",
                              display: "block",
                            }}
                          >
                            {plan.discount}
                          </span>
                        )}
                      </h2>
                      <hr
                        style={{ borderColor: "#e0e0e0", margin: "15px 0" }}
                      />
                      <ul
                        style={{
                          listStyle: "none",
                          padding: "0",
                          margin: "0",
                          display: "flex",
                          flexDirection: "column",
                          gap: "12px",
                        }}
                      >
                        <li
                          style={{ display: "flex", alignItems: "flex-start" }}
                        >
                          <i
                            className="fa-solid fa-check"
                            style={{
                              color: "#10b981",
                              marginRight: "12px",
                              minWidth: "20px",
                              paddingTop: "2px",
                            }}
                          ></i>
                          {plan.health_dashboard}
                        </li>
                        <li
                          style={{ display: "flex", alignItems: "flex-start" }}
                        >
                          <i
                            className="fa-solid fa-check"
                            style={{
                              color: "#10b981",
                              marginRight: "12px",
                              minWidth: "20px",
                              paddingTop: "2px",
                            }}
                          ></i>
                          {plan.notifications_alerts}
                        </li>
                        <li
                          style={{ display: "flex", alignItems: "flex-start" }}
                        >
                          <i
                            className="fa-solid fa-check"
                            style={{
                              color: "#10b981",
                              marginRight: "12px",
                              minWidth: "20px",
                              paddingTop: "2px",
                            }}
                          ></i>
                          File Upload : {plan.file_upload}
                        </li>
                        <li
                          style={{ display: "flex", alignItems: "flex-start" }}
                        >
                          <i
                            className="fa-solid fa-check"
                            style={{
                              color: "#10b981",
                              marginRight: "12px",
                              minWidth: "20px",
                              paddingTop: "2px",
                            }}
                          ></i>
                          File Upload : {plan.file_size}
                        </li>
                        <li
                          style={{ display: "flex", alignItems: "flex-start" }}
                        >
                          <i
                            className="fa-solid fa-check"
                            style={{
                              color: "#10b981",
                              marginRight: "12px",
                              minWidth: "20px",
                              paddingTop: "2px",
                            }}
                          ></i>
                          {plan.report_generation}
                        </li>
                        <li
                          style={{ display: "flex", alignItems: "flex-start" }}
                        >
                          <i
                            className="fa-solid fa-check"
                            style={{
                              color: "#10b981",
                              marginRight: "12px",
                              minWidth: "20px",
                              paddingTop: "2px",
                            }}
                          ></i>
                          {plan.medical_chatbot}
                        </li>
                      </ul>
                      <hr
                        style={{ borderColor: "#e0e0e0", margin: "15px 0" }}
                      />
                      <p
                        style={{
                          color: "#6b7280",
                          textAlign: "center",
                          margin: "0",
                        }}
                      >
                        Expire Date : {plan.expiry_date}
                      </p>
                    </div>
                    <button
                      onClick={() =>
                        handleSubmit(plan.price_id, plan.plane_name_ui)
                      }
                      className="btn mt-2"
                      style={{
                        backgroundColor: "#111827",
                        color: "white",
                        width: "60%",
                        padding: "12px 20px",
                        borderRadius: "8px",
                        border: "none",
                        cursor: "pointer",
                        fontSize: "14px",
                        fontWeight: "500",
                        margin: "15px auto 0",
                        display: "block",
                      }}
                    >
                      Buy now
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      </div>
    </div>
  );
};

export default Pricing;
