// import axiosInstance from "../utils/axiosInstance";

// export const riskAPI = {
//     // Scorecard Rules
//     getScorecardRules: (type) => axiosInstance.get(`risk_engine/risk/credit-rules/?type=${type}`),
//     createScorecardRule: (data) => axiosInstance.post('risk_engine/risk/credit-rules/', data),
//     deleteScorecardRule: (id) => axiosInstance.delete(`risk_engine/risk/credit-rules/${id}/`),

//     // Geo-Fencing Zones
//     getBlockedZones: () => axiosInstance.get('risk_engine/risk/negative-areas/'),
//     createBlockedZone: (data) => axiosInstance.post('risk_engine/risk/negative-areas/', data),
//     deleteBlockedZone: (id) => axiosInstance.delete(`risk_engine/risk/negative-areas/${id}/`),
// };


// src/services/riskEngineService.js
import axiosInstance from "../utils/axiosInstance";

const riskEngineService = {
  /* Credit Score Rules */

  // GET: List credit score rules
  getCreditScoreRules() {
    return axiosInstance.get(
      "risk_engine/risk/credit-rules/"
    );
  },

  // POST: Create a new credit score rule
  createCreditScoreRule(data) {
    return axiosInstance.post(
      "risk_engine/risk/credit-rules/",
      data
    );
  },

  /* Negative Areas */

  // GET: List negative areas
  getNegativeAreas() {
    return axiosInstance.get(
      "risk_engine/risk/negative-areas/"
    );
  },

  // POST: Create a negative area
  createNegativeArea(data) {
    return axiosInstance.post(
      "risk_engine/risk/negative-areas/",
      data
    );
  },
};

export default riskEngineService;
