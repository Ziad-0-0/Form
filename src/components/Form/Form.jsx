import { useState } from "react";
import Input from "../Input/Input";
import "./style.css";
import Alert from "../Alert/Alert";
export default function Form() {
    const [data, setData] = useState({
        name: "",
        phoneNumber: "",
        age: "",
        salary: "",
        isEmployee: false,
    });
    const [alert, setAlert] = useState(false);
    const [error, setError] = useState("");
    function handelClick(ele) {
        ele.preventDefault();
        setError("");
        if (
            data.phoneNumber.trim().length <= 10 ||
            data.phoneNumber.trim().length >= 12
        ) {
            setError("The Phone Number is Wrong");
        } else if (data.age <= 18 || data.age >= 65) {
            setError("Age must be between 18 and 65");
        }
        setAlert(true);
        setTimeout(() => {
            setAlert(false);
        }, 3000);
    }

    return (
        <>
            <div className="container">
                <div className="title">
                    <h1>Form</h1>
                </div>
                <hr />
                <form>
                    <Input label={"Name"}>
                        <input
                            type="text"
                            placeholder="Type Your Name"
                            value={data.name}
                            onChange={(e) => {
                                setData({ ...data, name: e.target.value });
                            }}
                        />
                    </Input>
                    <Input label={"Phone"}>
                        <input
                            type="tel"
                            placeholder="Type Your PhoneNumber"
                            pattern="[0-9]*"
                            value={data.phoneNumber}
                            onChange={(e) => {
                                setData({
                                    ...data,
                                    phoneNumber: e.target.value,
                                });
                            }}
                        />
                    </Input>
                    <Input label={"Age"}>
                        <input
                            type="number"
                            placeholder="Type Your Age"
                            value={data.age}
                            onChange={(e) => {
                                setData({ ...data, age: e.target.value });
                            }}
                        />
                    </Input>
                    <Input label={"Salary"}>
                        <select
                            placeholder="select your salary range"
                            value={data.salary}
                            onChange={(e) => {
                                setData({ ...data, salary: e.target.value });
                            }}
                        >
                            <option value="Less Than $500">
                                Less Than $500
                            </option>
                            <option value="from $1000 to $2000">
                                From $1000 to $2000
                            </option>
                            <option value="More Than $10000">
                                More Than $10000
                            </option>
                        </select>
                    </Input>
                    <div className="checkbox">
                        <input
                            id="checkbox"
                            type="checkbox"
                            checked={data.isEmployee}
                            onChange={(e) => {
                                setData({
                                    ...data,
                                    isEmployee: e.target.checked,
                                });
                            }}
                        />
                        <label htmlFor="checkbox">Are You Employee ?</label>
                    </div>
                    <button
                        onClick={handelClick}
                        disabled={
                            data.name == "" ||
                            data.phoneNumber == "" ||
                            data.age == ""
                        }
                    >
                        submit
                    </button>
                </form>
            </div>
            <Alert
                isVisible={alert}
                onClose={() => {
                    setAlert(false);
                }}
                isError={error}
            />
        </>
    );
}
