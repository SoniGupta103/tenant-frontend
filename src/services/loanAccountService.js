import axiosInstance from "../utils/axiosInstance";

export const loanAccountAPI = {
    
    getAllAccounts: () => axiosInstance.get('loan-accounts/'),

    getAccountById: (id) => axiosInstance.get(`loan-accounts/${id}/`),

    getSchedule: (id) => axiosInstance.get(`loan-accounts/${id}/schedule/`),

    getTransactions: (id) => axiosInstance.get(`loan-accounts/${id}/transactions/`),

    downloadStatement: (id) => axiosInstance.get(`loan-accounts/${id}/statement/`, { responseType: 'blob' }),

    forecloseAccount: (id, data) => axiosInstance.post(`loan-accounts/${id}/foreclose/`, data)
};