import apiClient from "../../config/apiClient";

export const sendDynamicEmailsSwift = async (receiverEmails, subject, body) => {
  try {
    let data = {
      receiver_emails: receiverEmails.map((email) => email),
      subject: subject,
      body: body,
    };

    const response = await apiClient.post("send-email/", data);

    if (response.status === 200) {
      const resultCount = response.data;
      Swal.fire({
        title: "Emails sent successfully!!",
        icon: "success",
        button: "Close",
      });
      return true;
    } else {
      const errorData = await response.json();
      Swal.fire({
        title: errorData?.message || "Error sending emails",
        button: "Close",
      });
      return false;
    }
  } catch (error) {
    console.error("Error sending emails:", error);
    Swal.fire({
      title: "Error sending emails",
      text: error?.message,
      icon: "error",
      button: "Close",
    });
    return false;
  }
};

const sendMail = () => {
  Swal.fire({
    text: "Allow user to copy paste from excel email and bind auto @cuchd.in auto at the back",
  });
};
