import React from "react";
import styled from "styled-components";
import { device } from "../Devices/Devices";

const InputField = styled.input`
  border: 0;
  border-bottom: 1px solid;
  border-color: ${(props) =>
    props.showError
      ? props.theme.colors.red
      : props.theme.colors.inputBorderColor};
  padding: 3px;
  padding-bottom: 10px;
  font-size: 16px;
  display: inline-block;
  color: ${(props) => props.theme.colors.black};
  margin-top: ${(props) => props.marginTop || "10px"};
  margin-bottom: ${(props) => props.marginBottom || "10px"};
  width: ${(props) => props.width || "100%"};
  &:focus {
    outline: none;
  }
  @media ${device.tablet} {
    width: 90%;
  }
`;

const TextArea = styled.textarea`
  border: 1px solid;
  border-color: ${(props) =>
    props.showError
      ? props.theme.colors.red
      : props.theme.colors.inputBorderColor};
  padding: 3px;
  display: inline-block;
  font-size: 16px;
  resize: none;
  margin-top: ${(props) => props.marginTop || "10px"};
  margin-bottom: ${(props) => props.marginBottom || "10px"};
  width: ${(props) => props.width || "100%"};
  &:focus {
    outline: none;
  }
  @media ${device.tablet} {
    width: 90%;
  }
`;

const FormInput = (props) => {
  return (
    <div>
      {!props.multiline ? (
        <InputField
          onChange={(e) => props.setValue(props.name, e.target.value)}
          {...props}
        />
      ) : (
        <TextArea
          onChange={(e) => props.setValue(props.name, e.target.value)}
          rows={props.rows || 5}
          cols={props.cols || 5}
          {...props}
        ></TextArea>
      )}
    </div>
  );
};

export default FormInput;
