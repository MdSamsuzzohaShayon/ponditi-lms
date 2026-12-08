import React from 'react';
import { useDispatch, useSelector } from 'react-redux';
import axios from '@/config/axios';
import { toggleLoading } from '@/redux/reducers/elementsSlice';
import { setAddTuitionm, setTuitionmList, resetAddTuitionm } from '@/redux/reducers/tuitionmReducer';
import { useAppSelector } from '@/redux/store';
import { useRouter } from 'next/navigation';
import { useToast } from '@/lib/ToastProvider';
import { TError, ITuitionm } from '@/types';


interface ITuitionmAddProps {
  togglePartHandler: (e: React.SyntheticEvent) => void;
  tuitionmList: ITuitionm[];
}
function TuitionmAdd({ togglePartHandler, tuitionmList }: ITuitionmAddProps) {
  const dispatch = useDispatch();
  const router = useRouter();
  const {addToast} = useToast();

  const classtypeList = useAppSelector((state) => state.classtype.classtypeList);
  const addTuitionm = useAppSelector((state) => state.tuitionm.addTuitionm);

  const addTuitionmHandler = async (e: React.SyntheticEvent) => {
    e.preventDefault();
    if (addTuitionm.name === '') {
      addToast('You must put tuitionm name', 'error');
      return;
    }

    try {
      dispatch(toggleLoading(true));
      const response = await axios.post('/tuitionm/add', addTuitionm);
      if (response.status === 201) {
        dispatch(setTuitionmList([response.data.tuitionm, ...tuitionmList]));
        dispatch(resetAddTuitionm());
        addToast('Tuition medium added successfully', 'success');
      }
    } catch (error: unknown) {
      console.error(error);
      if ((error as TError)?.response?.data?.msg) {
        addToast((error as TError)?.response?.data?.msg || 'An error occurred while adding tuition medium. Please try again.', 'error');
      }
      if ((error as TError)?.response?.status === 401 || (error as TError)?.response?.status === 405) {
        window.localStorage.removeItem('user');
        router.push('/admin/login');
      }
    } finally {
      dispatch(toggleLoading(false));
    }
    return null;
  };

  const inputChangeHandler = (e: React.ChangeEvent<HTMLInputElement>) => {
    dispatch(setAddTuitionm({ [e.target.name]: e.target.value }));
  };


  return (
    <div className="TuitionmAdd">
      <div className="row mx-0 mb-3">
        <div className="col">
          <h1 className="h1">Add Tuition Medium</h1>
        </div>
      </div>
      <form className="mb-5" onSubmit={addTuitionmHandler}>
        <div className="row mx-0 mb-3">
          <div className="col">
            <label htmlFor="name">Medium Name</label>
            <input type="text" className="form-control" name="name" onChange={inputChangeHandler} />
          </div>
        </div>
        <div className="row mb-3 mx-0 d-flex">
          <div className="col">
            <button className="btn btn-primary w-fit" type="submit" id="tuitionm-addon">
              Add Class Type
            </button>
            <a href="#" className="btn btn-secondary w-fit" onClick={togglePartHandler} role="button">
              See class list
            </a>
          </div>
        </div>
      </form>
    </div>
  );
}

export default TuitionmAdd;
