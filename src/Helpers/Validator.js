import { isPossiblePhoneNumber } from 'libphonenumber-js';

export const validateEmail = text =>
  /^(([^<>()[\]\\.,;:\s@"]+(\.[^<>()[\]\\.,;:\s@"]+)*)|(".+"))@((\[[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\])|(([a-zA-Z\-0-9]+\.)+[a-zA-Z]{2,}))$/.test(
    text,
  );

export const validatePhone = (number, code) => {
  if (!number) return false;

  return isPossiblePhoneNumber(number, code);
};
