import axios from "axios";

const client=axios.create({
    baseURL:"http://localhost:8000"
})
export async function login(username,password) {
    const {data}= await client({
    method:"POST",
    url:"/login",
    data:{
        username,
        password,
    }
    })
    return data;
}
export async function signup(name, username, password) {
    const { data } = await client({
      method: "POST",
      url: "/signup", // آدرس درخواست ثبت‌نام
      data: {
        name,       // نام
        username,   // نام کاربری
        password,   // رمز عبور
      },
    });
    return data;
  }