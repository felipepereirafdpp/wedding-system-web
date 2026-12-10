import axios from "axios";

export const urlAPI = axios.create({
    baseURL: "https://casamento.runasp.net/api"
});
export const urlAPIMERCADOPAGO = axios.create({
    baseURL: "https://casamento.runasp.net/api/Payments/"
})