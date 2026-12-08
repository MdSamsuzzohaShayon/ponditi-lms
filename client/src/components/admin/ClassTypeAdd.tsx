import React from 'react';
import { useDispatch, useSelector } from 'react-redux';
import axios from '../../config/axios';
import { toggleLoading } from '../../redux/reducers/elementsSlice';
import { setAddClassType, setClasstypeList, resetAddClassType } from '../../redux/reducers/classtypeReducer';
import { useAppSelector } from '@/redux/store';
import { useRouter } from 'next/navigation';
import { useToast } from '@/lib/ToastProvider';
import { TError } from '@/types/elements';

// @ts-ignore
function ClassTypeAdd(props) {
  const dispatch = useDispatch();
  const router = useRouter();
  const { addToast } = useToast();

  const tuitionmList = useAppSelector((state) => state.tuitionm.tuitionmList);
  const addClassType = useAppSelector((state) => state.classtype.addClassType);

  const addClassTypeHandler = async (e: React.SyntheticEvent) => {
    e.preventDefault();
    if (addClassType.name === '') {
      addToast('You must put classtype name', 'error');
      return;
    }

    try {
      dispatch(toggleLoading(true));
      const response = await axios.post('/classtype/add', addClassType);
      if (response.status === 201) {
        dispatch(setClasstypeList([response.data.classType, ...props.classtypeList]));
        dispatch(resetAddClassType());
      }
    } catch (error: unknown) {
      console.error(error);
     
      if ((error as TError)?.response?.data?.msg) {
        addToast((error as TError)?.response?.data?.msg || 'An error occurred while adding class type. Please try again.', 'error');
      }
      if ((error as TError)?.response?.status === 401 || (error as TError)?.response?.status === 405) {
        window.localStorage.removeItem('user');
        router.push('/admin/login');
      }
    } finally {
      // console.log('finally');
      dispatch(toggleLoading(false));
    }
  };

  const inputChangeHandler = (e: React.ChangeEvent<HTMLInputElement>) => {
    // console.log({[iche.target.name]: iche.target.value});
    dispatch(setAddClassType({ [e.target.name]: e.target.value }));
  };



  const tuitionMediumSelectionHandler = (e: React.ChangeEvent<HTMLSelectElement | HTMLInputElement>) => {
    // e.preventDefault();
    const tuitionmIdList: number[] = [...addClassType.tuitionmId];
    const targetedId = parseInt(e.target.value, 10);
    // @ts-ignore
    if (e.target.checked === true) {
      tuitionmIdList.push(targetedId);
      dispatch(setAddClassType({ tuitionmId: tuitionmIdList }));
    } else {
      // remove
      const targetedIdIndex = tuitionmIdList.indexOf(targetedId);
      tuitionmIdList.splice(targetedIdIndex, 1);
      dispatch(setAddClassType({ tuitionmId: tuitionmIdList }));
    }
  };
  return (
    <div className="ClassTypeAdd">
      <div className="row mx-0 mb-3">
        <div className="col">
          <h1 className="h1">Add Class Type</h1>
        </div>
      </div>
      <form className="mb-5" onSubmit={addClassTypeHandler}>
        <div className="row mx-0 mb-3">
          <div className="col">
            <label htmlFor="name fs-4">Class Name</label>
            <input
              type="text"
              className="form-control"
              placeholder="E.G. Class 1"
              name="name"
              aria-label="Recipient's username"
              aria-describedby="classtype-addon"
              onChange={inputChangeHandler}
            />
          </div>
        </div>
        <div className="row mx-0 mb-3">
          <p className="fs-4">Tuition Medium</p>
          {tuitionmList &&
            tuitionmList.map((tm, tmIdx) => (
              <div className="col-md-3" key={tmIdx}>
                <div className="form-check form-check-inline">
                  <input className="form-check-input" type="checkbox" id={tm.name} name={tm.name} value={tm.id} onChange={tuitionMediumSelectionHandler} />
                  <label className="form-check-label" htmlFor={tm.name}>
                    {tm.name}
                  </label>
                </div>
              </div>
            ))}
        </div>
        <div className="row mb-3 mx-0 d-flex">
          <div className="col">
            <button className="btn btn-primary w-fit" type="submit" id="classtype-addon">
              Add Class Type
            </button>
            <a href="#" className="btn btn-secondary w-fit" onClick={props.togglePartHandler} role="button">
              See class list
            </a>
          </div>
        </div>
      </form>
    </div>
  );
}

export default ClassTypeAdd;
