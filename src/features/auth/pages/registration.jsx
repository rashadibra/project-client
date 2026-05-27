import React from 'react'
import { useState } from 'react';
import { Link } from "react-router-dom"
import { Button, Checkbox, Form, Input } from 'antd';
import axios from 'axios'

function registration() {


    const [newUser, setnewUser] = useState({
        userName: "",
        userEmail: "",
        userPassword: ""
    })
    const onFinish = async (values) => {
        console.log('Success:', values);
        setnewUser({
            userName: values.username,
            userEmail: values.email,
            userPassword: values.password
        })
        try {
            const backendUrl = import.meta.env.VITE_BACKEND_API_URL
            const res = await axios.post(backendUrl + "registration", newUser);
        } catch (error) {
            console.log(error);
            console.log("user registration is invalid");
        }

    };
    const onFinishFailed = errorInfo => {
        console.log('Failed:', errorInfo);
    };
    return (
        <div className='w-100 vh-100 d-flex justify-content-center align-items-center'>
            <section>
                <div>
                    <h2>
                        Registration
                    </h2>
                </div>
                <div className="">
                    <Form
                        name="basic"
                        labelCol={{ span: 8 }}
                        wrapperCol={{ span: 16 }}
                        style={{ maxWidth: 600 }}
                        initialValues={{ remember: true }}
                        onFinish={onFinish}
                        onFinishFailed={onFinishFailed}
                        autoComplete="off"
                    >
                        <Form.Item
                            label="UserName"
                            name="username"
                            rules={[{ required: true, message: 'Please input your username!' }]}
                        >
                            <Input />
                        </Form.Item>
                        <Form.Item
                            label="Email"
                            name="email"
                            rules={[{ required: true, message: 'Please input your email!' }]}
                        >
                            <Input />
                        </Form.Item>

                        <Form.Item
                            label="Password"
                            name="password"
                            rules={[{ required: true, message: 'Please input your password!' }]}
                        >
                            <Input.Password />
                        </Form.Item>
                        <Form.Item
                            label="Try password"
                            name="tryPassword"
                            rules={[{ required: true, message: 'Please input your password!' }]}
                        >
                            <Input.Password />
                        </Form.Item>

                        <Form.Item name="remember" valuePropName="checked" label={null}>
                            <Checkbox>Remember me</Checkbox>
                        </Form.Item>

                        <Form.Item label={null}>
                            <Button type="primary" htmlType="submit">
                                Submit
                            </Button>
                        </Form.Item>
                        <Form.Item>
                            <Link to="/login">Login</Link>
                        </Form.Item>
                    </Form>
                </div>
            </section>
        </div>
    )
}

export default registration