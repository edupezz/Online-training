import axios from "axios";

const ResetPassword = axios.create({
    baseURL: "https://api.staging.keirusglobal.com/api/v1/admin/",
    headers: { 'content-type': 'application/json', 'accept': 'application/json' },
})


export function Post(url: string, key?: any, data?: any){
    return ResetPassword.post(url, key, data)
}