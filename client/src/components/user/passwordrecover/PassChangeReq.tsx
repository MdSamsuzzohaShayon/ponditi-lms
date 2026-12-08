import { useDispatch } from 'react-redux';
import React from 'react';
import { toggleLoading } from '@/redux/reducers/elementsSlice';
import axios from '@/config/axios';

import { PassChangeReqPropsInterface, SendCodeToPhoneOrEmailInterface } from '@/types/pages/passwordRecoverinterface';
import { useToast } from '@/lib/ToastProvider';

function PassChangeReq({ resetPassReq, toNextStep, inputChangeHandler }: PassChangeReqPropsInterface) {
  const dispatch = useDispatch();
  const {addToast} = useToast();

  // const resetPassReq = useSelector((state) => state.user.resetPassReq);

  const passChangeReqHandler = async (pcre: React.FormEvent<HTMLFormElement>) => {
    pcre.preventDefault();
    

    if (resetPassReq.phoneoremail === '') {
      addToast('both field must be filled', 'error');
    }

    const newObj: SendCodeToPhoneOrEmailInterface = {};
    if (resetPassReq.phoneoremail.toString().includes('@')) {
      newObj.email = resetPassReq.phoneoremail;
    } else {
      newObj.phone = resetPassReq.phoneoremail;
    }

    try {
      dispatch(toggleLoading(true));
      const response = await axios.post('/user/forgetpassword', newObj, {
        headers: {
          'Content-Type': 'application/json',
        },
      });
      if (response.status === 201) {
        // navigate to next step
        toNextStep();
      }
    } catch (error: unknown) {
      console.error(error);
      addToast('An error occurred while sending the OTP. Please try again.', 'error');
    } finally {
      dispatch(toggleLoading(false));
    }
  };

  return (
    <div>
      <form onSubmit={passChangeReqHandler}>
        <div className="row mb-3">
          <div className="col-md-12">
            <label htmlFor="phoneoremail">Phone or Email (an OTP will be sent to your phone)</label>
            <input type="text" className="form-control" name="phoneoremail" defaultValue={resetPassReq.phoneoremail} onChange={inputChangeHandler} />
          </div>
        </div>
        <div className="row mb-3">
          <div className="col">
            <button type="submit" className="btn btn-primary w-fit">
              Submit
            </button>
          </div>
        </div>
      </form>
    </div>
  );
}

export default PassChangeReq;
