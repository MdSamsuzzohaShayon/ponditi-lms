/* eslint-disable jsx-a11y/anchor-is-valid */
/* eslint-disable no-param-reassign */
import React, { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import axios from '@/config/axios';
import MessageList from '../elements/MessageList';
import Loader from '../elements/Loader';
import { toggleLoading } from '@/redux/reducers/elementsSlice';
import { setTuitionmList, setAddTuitionm } from '@/redux/reducers/tuitionmReducer';
import TuitionmAdd from './TuitionmAdd';
import List from './List';
import { useRouter } from 'next/navigation';
import { useAppSelector } from '@/redux/store';
import { useToast } from '@/lib/ToastProvider';
import { TError } from '@/types';

function TuitionmContent() {
  const dispatch = useDispatch();
  const {addToast} = useToast();
  const router = useRouter();

  const [addContent, setAddContent] = useState(false);

  const isLoading = useAppSelector((state) => state.elements.isLoading);
  const tuitionmList = useAppSelector((state) => state.tuitionm.tuitionmList);

  const deleteTuitionmHandler = async (e: React.SyntheticEvent, tuitionmId: number) => {
    e.preventDefault();
    try {
      dispatch(toggleLoading(true));
      const response = await axios.delete(`/tuitionm/delete/${tuitionmId}`);
      if (response.status === 200) {
        const newTuitionmList = tuitionmList.filter((ctl) => ctl.id !== tuitionmId);
        dispatch(setTuitionmList(newTuitionmList));
      }
    } catch (error: unknown) {
      console.error(error);

      if ((error as TError)?.response?.data?.msg) {
        addToast((error as TError)?.response?.data?.msg || "An error occurred", 'error');
      }
      if ((error as TError)?.response?.status === 401 || (error as TError)?.response?.status === 405) {
        window.localStorage.removeItem('user');
        router.push('/admin/login');
      }

    } finally {

      dispatch(toggleLoading(false));
    }
  };

  const togglePartHandler = (e: React.SyntheticEvent) => {
    e.preventDefault();
    // eslint-disable-next-line no-return-assign
    setAddContent((prevState) => (prevState = !prevState));
  };

  return (
    <div className="TuitionmContent w-full">
      {isLoading ? (
        <Loader />
      ) : (
        <div className="container">
          <MessageList />
          {addContent ? (
            <TuitionmAdd togglePartHandler={togglePartHandler} tuitionmList={tuitionmList} />
          ) : (
            <>
              <List list={tuitionmList} title="Tuition Medium List" deleteHandler={deleteTuitionmHandler} />
              <div className="row my-3 mx-0">
                <a href="#" className="btn btn-primary w-fit" onClick={togglePartHandler} role="button">
                  Add Tuition Medium
                </a>
              </div>
            </>
          )}
        </div>
      )}
    </div>
  );
}

export default TuitionmContent;
