
import { create } from "axios";
import { useState } from "react";
import { useNavigate } from "react-router";

export const axiosClient = create({
  baseURL: "http://localhost:7777/api/v1",
  withCredentials: true,
});

export interface ISignIn {
  username: string;
  password: string;
}

export default function Auth() {
  const navigate = useNavigate();

  const [data, setData] = useState<ISignIn>({
    username: "",
    password: "",
  });

  async function signIn() {
    try {
      const response = await axiosClient.post("/auth/signin", data);

      console.log("Response:", response.data);
      navigate("/home");
    } catch (error) {
      console.log("Error:", error);
    }
  }

  return (
  <>
    <div className="min-h-screen flex justify-center items-center p-5 bg-[#f5f6fa]">

      <div className=" w-140 max-w-200 h-120 bg-white border border-gray-200 rounded-[20px] p-12">

    
       <h1 className="flex justify-center items-center text-[40px] font-bold text-gray-900 mb-6 ">
          Sign in
        </h1>

        <div className="flex flex-col gap-6 flex justify-center items-center ">
            <div className="flex flex-col gap-4 ">
                <label className="text-xl text-gray-800">Username</label>

            <input type="text"placeholder="Username"value={data.username}onChange={(x) =>setData({ ...data, username: x.target.value })}
            className="w-[450px] h-[68px]  px-5 border border-gray-300 rounded-xl text-lg outline-none focus:border-[#5045e9]"
            />
            </div>
            <div className="flex flex-col gap-4">
                <label className="text-xl text-gray-800">Password</label>

            <input type="password" placeholder="Password" value={data.password} onChange={(x) =>setData({ ...data, password: x.target.value })}
              className="w-[450px] h-[68px] px-5 border border-gray-300 rounded-xl text-lg outline-none focus:border-[#5045e9]"
            />
          </div>

          <button onClick={signIn} className="w-[450px] h-[68px] bg-[#5045e9] hover:bg-[#4035d5] text-white text-xl rounded-xl transition"
          >Sign in</button>
          </div>

      </div>
    </div>
  </>
);
}
