import React, { Component, useState } from "react";
import { CiCircleCheck } from "react-icons/ci";
import { CiCircleAlert } from "react-icons/ci";
import { GoX } from "react-icons/go";
import "./style.css";

function Alert({ isVisible, onClose, isError }) {
    return (
        <>
            <div
                className={
                    isVisible === true
                        ? "alert-container active"
                        : "alert-container"
                }
                id={isError != "" ? "error" : ""}
            >
                <div className="alert-text">
                    {isError != "" ? (
                        <CiCircleAlert className="icon" />
                    ) : (
                        <CiCircleCheck className="icon" />
                    )}
                    <p>{isError != "" ? isError : "Form Submitted"}</p>
                </div>
                <button className="alert-btn" onClick={onClose}>
                    <GoX />
                </button>
            </div>
        </>
    );
}

export default Alert;
