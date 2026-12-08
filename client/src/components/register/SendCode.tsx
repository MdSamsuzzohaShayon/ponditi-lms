'use client'

import React, { useState } from 'react';
import { useDispatch } from 'react-redux';
import { useAppSelector } from '@/redux/store';
import {
  setSendOTP,
  setVerifyCode,
  setHasPhone,
  setUserSendVerifyStep,
} from '@/redux/reducers/userReducer';
import {
  toggleLoading,
  setSuccessMessageList,
} from '@/redux/reducers/elementsSlice';
import axios from '@/config/axios';
import countryPhoneCodes from '@/data/countryPhoneCode.json';
import { VERIFY_CODE } from '@/config/keys';
import { useToast } from '@/lib/ToastProvider';


function SendCode({styles}: {styles: Record<string, string>}) {
  const dispatch = useDispatch();
  const {addToast} = useToast(); 
  const [noValidate, setNoValidate] = useState(true);

  const sendOTP = useAppSelector((state) => state.user.sendOTP);

  const validatePhoneNumber = (phone: string): { isValid: boolean; error?: string } => {
    if (!phone) return { isValid: false, error: 'Phone number is required' };
    if (phone.length !== 11) return { isValid: false, error: 'Number must be 11 digits' };
    if (phone[0] !== '0') return { isValid: false, error: 'Number must start with 0' };
    return { isValid: true };
  };

  const handleInputChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>
  ) => {
    dispatch(setSendOTP({ [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setNoValidate(false);

    const validation = validatePhoneNumber(sendOTP.phone);
    if (!validation.isValid) {
      addToast(validation.error || 'Invalid phone number', 'error');
      return;
    }

    try {
      dispatch(toggleLoading(true));

      const response = await axios.post('/user/sendotp', sendOTP, {
        headers: { 'Content-Type': 'application/json' },
      });

      if (response.status === 201 || response.status === 208) {
        dispatch(setVerifyCode({ phone: sendOTP.phone, otp: '' }));
        dispatch(setHasPhone(true));
        dispatch(setUserSendVerifyStep(VERIFY_CODE));
        dispatch(setSuccessMessageList([response.data.msg]));
      }
    } catch (error: unknown) {
      console.error(error);
      addToast("Failed to send code. Please try again.", "error");
    } finally {
      dispatch(toggleLoading(false));
    }
  };

  const renderPhoneError = () => {
    if (noValidate) return null;
    const validation = validatePhoneNumber(sendOTP.phone);
    if (!validation.isValid) {
      return <p className={styles.errorMessage}>{validation.error}</p>;
    }
    return null;
  };

  return (
    <>
      {/* Step indicator — communicates the 2-step flow */}
      <div className={styles.stepIndicator}>
        <span className={`${styles.stepPill} ${styles.stepPillActive}`}>
          1 · Phone
        </span>
        <span className={styles.stepArrow} aria-hidden="true">→</span>
        <span className={styles.stepPill}>2 · Verify</span>
      </div>

      <form onSubmit={handleSubmit} noValidate={noValidate}>
        <div className="row g-4">
          {/* Phone field */}
          <div className="col-12">
            <label htmlFor="phone" className={styles.label}>
              📱 Mobile Number
            </label>

            <div className={styles.phoneGroup}>
              <select
                name="cc"
                id="cc"
                className={styles.countrySelect}
                value={sendOTP.cc}
                onChange={handleInputChange}
                aria-label="Country code"
              >
                {countryPhoneCodes.map((country, idx) => (
                  <option key={idx} value={country.code}>
                    +{country.code}
                  </option>
                ))}
              </select>

              <input
                type="tel"
                name="phone"
                id="phone"
                className={styles.phoneField}
                placeholder="017XXXXXXXX"
                value={sendOTP.phone}
                onChange={handleInputChange}
                autoComplete="tel"
              />
            </div>

            {renderPhoneError()}

            <p className={styles.fieldHint}>
              A 6-digit verification code will be sent to this number.
            </p>
          </div>

          {/* Submit */}
          <div className="col-12">
            <button type="submit" className={`btn btn-primary`}>
              Send Verification Code →
            </button>
          </div>
        </div>
      </form>
    </>
  );
}

export default SendCode;