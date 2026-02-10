// import axiosInstance from "../utils/axiosInstance";

// export const calendarAPI = {

//   // ---------------- FINANCIAL YEARS ----------------
//   getFinancialYears() {
//     return axiosInstance.get("calendar/financial-years/");
//   },
//   createFinancialYear(data) {
//     return axiosInstance.post("tenant/calendar/financial-years/", data);
//   },
//   updateFinancialYear(id, data) {
//     return axiosInstance.put(`tenant/calendar/financial-years/${id}/`, data);
//   },
//   deleteFinancialYear(id) {
//     return axiosInstance.delete(`tenant/calendar/financial-years/${id}/`);
//   },

//   // ---------------- REPORTING PERIODS ----------------
//   getReportingPeriods() {
//     return axiosInstance.get("tenant/calendar/reporting-periods/");
//   },
//   createReportingPeriod(data) {
//     return axiosInstance.post("tenant/calendar/reporting-periods/", data);
//   },
//   deleteReportingPeriod(id) {
//     return axiosInstance.delete(`tenant/calendar/reporting-periods/${id}/`);
//   },

//   // ---------------- HOLIDAYS ----------------
//   getHolidays() {
//     return axiosInstance.get("tenant/calendar/holidays/");
//   },
//   createHoliday(data) {
//     return axiosInstance.post("tenant/calendar/holidays/", data);
//   },
//   deleteHoliday(id) {
//     return axiosInstance.delete(`tenant/calendar/holidays/${id}/`);
//   },

//   // ---------------- ASSESSMENT YEARS ----------------
//   getAssessmentYears() {
//     return axiosInstance.get("tenant/calendar/assessment-years/");
//   },
//   createAssessmentYear(data) {
//     return axiosInstance.post("tenant/calendar/assessment-years/", data);
//   },
//   updateAssessmentYear(id, data) {
//     return axiosInstance.put(`tenant/calendar/assessment-years/${id}/`, data);
//   },
//   deleteAssessmentYear(id) {
//     return axiosInstance.delete(`tenant/calendar/assessment-years/${id}/`);
//   },

// };

import axiosInstance from "../utils/axiosInstance";

export const calendarAPI = {

  // ---------------- FINANCIAL YEARS ----------------
  getFinancialYears() {
    return axiosInstance.get("tenant/financial-years/");
  },

  createFinancialYear(data) {
    return axiosInstance.post("tenant/financial-years/", data);
  },

  updateFinancialYear(id, data) {
    return axiosInstance.put(`tenant/financial-years/${id}/`, data);
  },

  deleteFinancialYear(id) {
    return axiosInstance.delete(`tenant/financial-years/${id}/`);
  },

  // ---------------- REPORTING PERIODS ----------------
  getReportingPeriods() {
    return axiosInstance.get("tenant/calendar/reporting-periods/");
  },

  createReportingPeriod(data) {
    return axiosInstance.post("tenant/calendar/reporting-periods/", data);
  },

  deleteReportingPeriod(id) {
    return axiosInstance.delete(`tenant/calendar/reporting-periods/${id}/`);
  },

  // ---------------- HOLIDAYS ----------------
  getHolidays() {
    return axiosInstance.get("tenant/calendar/holidays/");
  },

  createHoliday(data) {
    return axiosInstance.post("tenant/calendar/holidays/", data);
  },

  deleteHoliday(id) {
    return axiosInstance.delete(`tenant/calendar/holidays/${id}/`);
  },

  // ---------------- ASSESSMENT YEARS ----------------
  // ⚠️ These will 404 until backend routes are added
  getAssessmentYears() {
    return axiosInstance.get("tenant/calendar/assessment-years/");
  },

  createAssessmentYear(data) {
    return axiosInstance.post("tenant/calendar/assessment-years/", data);
  },

  updateAssessmentYear(id, data) {
    return axiosInstance.put(`tenant/calendar/assessment-years/${id}/`, data);
  },

  deleteAssessmentYear(id) {
    return axiosInstance.delete(`tenant/calendar/assessment-years/${id}/`);
  },
};
