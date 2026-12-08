
const GOOGLE_SCRIPT_URL =
  import.meta.env.VITE_GOOGLE_SCRIPT_URL || "PASTE_YOUR_GOOGLE_WEB_APP_URL_HERE";

export async function submitToGoogleSheet(formData) {
  if (GOOGLE_SCRIPT_URL.includes("PASTE_YOUR_GOOGLE_WEB_APP_URL_HERE")) {
    throw new Error("VITE_GOOGLE_SCRIPT_URL is not configured");
  }

  const studentData = {
    studentName: formData.studentName,
    class: formData.studentClass,
    school: formData.school,
    academicStream: formData.academicStream,
    emailId: formData.email,
    phoneNumber: formData.phone,
    interestedDomain: formData.interestedDomain,
    parentGuardianName: formData.parentName,
    parentGuardianPhone: formData.parentPhone,
  };

  const response = await fetch(GOOGLE_SCRIPT_URL, {
    method: "POST",
    headers: {
      "Content-Type": "text/plain;charset=utf-8"
    },
    body: JSON.stringify(studentData)
  });

  if (!response.ok) {
    throw new Error(`Google Sheets request failed (${response.status}).`);
  }

  const result = await response.json();
  if (!result.success) {
    const error = new Error(result.error || "Google Sheets rejected the registration.");
    error.name = result.code || "GoogleSheetError";
    throw error;
  }

  return result;
}
