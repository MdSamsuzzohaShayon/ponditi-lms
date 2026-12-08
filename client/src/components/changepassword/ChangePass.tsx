import React from 'react';
import { useState } from 'react';
import { useDispatch } from 'react-redux';
import axios from '../../config/axios';
import { toggleLoading } from '../../redux/reducers/elementsSlice';
import { resetAuthUserInfo } from '../../redux/reducers/userReducer';
import { useRouter } from 'next/navigation';
import { useToast } from '@/lib/ToastProvider';
import { TError } from '@/types/elements';


function ChangePass() {
  const dispatch = useDispatch();
  const router = useRouter();
  const { addToast } = useToast();

  const initialUpdatePassword = {
    current: '',
    password: '',
    password2: '',
  };
  const [updatePassword, setUpdatePassword] = useState(initialUpdatePassword);

  const passwordChangeHandler = async (e: React.SyntheticEvent) => {
    e.preventDefault();
    if (updatePassword.current === '' || updatePassword.password === '') {
      addToast('You must fill all the fields', 'error');
      return;

    }
    if (updatePassword.current.length < 6 || updatePassword.password.length < 6) {
      addToast('Password can not be less than 6 charecter long', 'error');
      return;
    }
    if (updatePassword.password !== updatePassword.password2) {
      addToast('Password did not match', 'error');
      return;
    }
    try {
      dispatch(toggleLoading(true));
      const response = await axios.put('/admin/changepassword', updatePassword);
      if (response.status === 202) {
        addToast('Password changed successfully', 'success');
        router.push('/');
      }
    } catch (error: unknown) {
      console.error(error);

      if ((error as TError)?.response?.data?.msg) {
        addToast((error as TError)?.response?.data?.msg || 'An error occurred while changing password. Please try again.', 'error');
      }

      if ((error as TError)?.response?.status === 401 || (error as TError)?.response?.status === 405) {
        window.localStorage.removeItem('user');
        dispatch(resetAuthUserInfo());
        router.push('/user/login');
      }
    } finally {
      // console.log('finally');
      dispatch(toggleLoading(false));
    }
    return null;
  };

  const inputChangeHandler = (e: React.ChangeEvent<HTMLInputElement>) => {
    setUpdatePassword({ ...updatePassword, [e.target.name]: e.target.value });
  };



  return (
    <section className="ChangePass">
      <div className="container">
        <h2 className="mt-5">Change password</h2>
        <form onSubmit={passwordChangeHandler}>
          <div className="row mb-3">
            <div className="col">
              <div className="form-floating">
                <input type="password" className="form-control" id="current" name="current" placeholder="******" onChange={inputChangeHandler} />
                <label htmlFor="current">current password</label>
              </div>
            </div>
          </div>
          <div className="row mb-3">
            <div className="col-md-6 mb-3">
              <div className="form-floating">
                <input type="password" className="form-control" id="password" name="password" placeholder="******" onChange={inputChangeHandler} />
                <label htmlFor="password">new password</label>
              </div>
            </div>
            <div className="col-md-6 mb-3">
              <div className="form-floating">
                <input type="password" className="form-control" id="password2" name="password2" placeholder="******" onChange={inputChangeHandler} />
                <label htmlFor="password2">Confirm new password</label>
              </div>
            </div>
          </div>

          <div className="row mb-3">
            <div className="col">
              <button className="btn btn-primary" type="submit">
                Submit
              </button>
            </div>
          </div>
        </form>
      </div>
    </section>
  );
}

export default ChangePass;
