import React, { useState, useEffect, useRef } from 'react';
import Link from 'next/link';

// Google place API
import { useJsApiLoader, Autocomplete } from '@react-google-maps/api';

// Redux
import { setInitializeSchedule } from '@/redux/reducers/scheduledclassReducer';
import { toggleLoading } from '@/redux/reducers/elementsSlice';
import { resetAuthUserInfo } from '@/redux/reducers/userReducer';
import { useAppSelector, useAppDispatch } from '@/redux/store';

// Socket
import { useSocket } from '@/lib/ThemeProvider';

// Components
import Loader from '@/components/elements/Loader';

// Config/utils
import axios from '@/config/axios';

// Types
import { ETuitionStyle, TimeAMPMEnum } from '@/types/enums';
import { SlotInterface } from '@/types/redux/scheduledclassInterface';
import { formatAsDate, formatDate } from '@/utils/timeFunction';
import { useRouter } from 'next/navigation';
import { useToast } from '@/lib/ToastProvider';
import { TError } from '@/types';

function SendRequest() {
  const dateInputEl = useRef<HTMLInputElement>(null);
  /**
   * @api for google places
   */
  const { isLoaded } = useJsApiLoader({
    // googleMapsApiKey: process.env.NEXT_PUBLIC_GOOGLE_PLACE_API_KEY,
    googleMapsApiKey: "GOOGLE_PLACE_API_KEY",
    // libraries,
  });

  // Socket - Use socket from context
  const socket = useSocket(); // useContext
  const router = useRouter();
  const dispatch = useAppDispatch();
  const {addToast} = useToast();

  // Local state
  const [selectedSlot, setSelectedSlot] = useState<number | null>(null);
  const [selectedAmpm, setSelectedAmpm] = useState<string | null>(null);
  const [selectedNow, setSelectedNow] = useState<boolean | null>(false);
  const [autocomplete, setAutocomplete] = useState(null);
  const [minDate, setMinDate] = useState<string>();
  const [maxDate, setMaxDate] = useState<string>();

  // Redux state
  const selectedSearchUser = useAppSelector((state) => state.user.selectedUser);
  const authUserInfo = useAppSelector((state) => state.user.authUserInfo);
  const initializeSchedule = useAppSelector((state) => state.scheduledclass.initializeSchedule);
  const slotList = useAppSelector((state) => state.scheduledclass.slotList);
  const acceptedSCOU = useAppSelector((state) => state.scheduledclass.acceptedSCOU); // Later make it acceptedSCOU
  const tuitionStyle = useAppSelector((state) => state.scheduledclass.tuitionStyle);
  const classtypeList = useAppSelector((state) => state.classtype.constClasstypeList);
  const subjectList = useAppSelector((state) => state.subject.constSubjectList);

  /**
   * SET DEFAUL TODAY DATE
   * =========================================================================================================
   */
  useEffect(() => {
    const now = new Date();
    setMinDate(formatDate(now.toISOString(), 'yyyy-mm-dd'));
    // 2023-12-31
    setMaxDate(formatDate(now.toISOString(), 'yyyy-mm-dd', 5));
    setTimeout(() => {
      if (dateInputEl.current) {
        dateInputEl.current.valueAsDate = new Date();
      }
    }, 2000);
  }, []);

  /**
   * ON CHANGE EVENTS HANDLER
   * =========================================================================================================
   */
  const inputChangeHandler = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    e.preventDefault();
    dispatch(setInitializeSchedule({ [e.target.name]: e.target.value }));
  };
  const inputNumChangeHandler = (e: React.ChangeEvent<HTMLSelectElement | HTMLInputElement>) => {
    e.preventDefault();
    dispatch(setInitializeSchedule({ [e.target.name]: parseInt(e.target.value, 10) }));
  };

  const tuitionStyleChangeHandler = (e: React.ChangeEvent<HTMLSelectElement>) => {
    e.preventDefault();
    if (e.target.value === ETuitionStyle.SL) {
      dispatch(setInitializeSchedule({ [e.target.name]: e.target.value, tuitionlocation: selectedSearchUser.presentaddress }));
    } else {
      dispatch(setInitializeSchedule({ [e.target.name]: e.target.value }));
    }
  };



  const selectSlotHandler = (sse: React.SyntheticEvent, slot: number, ampm: string) => {
    sse.preventDefault();
    setSelectedSlot(slot);
    setSelectedAmpm(ampm);
    setSelectedNow(false);
    if (ampm === TimeAMPMEnum.PM) {
      dispatch(setInitializeSchedule({ time: `${slot + 12}:00` }));
    } else {
      dispatch(setInitializeSchedule({ time: `${slot}:00` }));
    }
  };

  const currentTimeSelecthandler = (ctse: React.SyntheticEvent) => {
    ctse.preventDefault();
    setSelectedSlot(null);
    setSelectedAmpm(null);
    setSelectedNow(true);
    // dispatch(setInitializeSchedule({ time: new Date(), date: new Date() }));
  };

  const placeChangedHandler = () => {
    try {
      if (autocomplete) {
        // @ts-ignore
        const lat = autocomplete.getPlace().geometry.location.lat();
        // @ts-ignore
        const lng = autocomplete.getPlace().geometry.location.lng();
        // @ts-ignore
        const addressdetail = `${autocomplete.getPlace().name}, ${autocomplete.getPlace().formatted_address}, (${lng}, ${lat})`;
        dispatch(setInitializeSchedule({ tuitionlocation: addressdetail }));
      }
    } catch (error) {
      console.log(error);
    }
  };

  // const startTimeChangeHandler = (ste) => {
  //   ste.preventDefault();
  //   dispatch(
  //     setInitializeSchedule({ start: inputToISOtime(ste.target.value) })
  //   );
  // };

  /**
   * SEND REQUEST / SUBMIT REQUEST
   * =========================================================================================================
   */
  const scheduledClassSubmitHandler = async () => {
    const newObj = structuredClone(initializeSchedule);
    newObj.ClassTypeId = 1;
    newObj.SubjectId = 1;
    if (selectedNow) {
      newObj.start = new Date().toISOString();
    } else {
      // @ts-ignore
      newObj.start = new Date([initializeSchedule.date, initializeSchedule.time]).toISOString();
    }


    if ((!newObj.time || newObj.time === '') && !selectedNow) {
      addToast('You must select a slot', 'error');
      return;
    }
    if (!newObj.tutionplace || newObj.tutionplace === '') {
      addToast('You must select a tution place', 'error');
      return;
    }

    if (newObj.tutionplace === ETuitionStyle.SL && newObj.tuitionlocation === '') {
      addToast('You must put a location', 'error');
      return;
    }

    if (!newObj.receiverId || newObj.receiverId === 0) {
      addToast('You must select a receiver', 'error');
      return;
    }


    // newObj.start = new Date([newObj.date, newObj.time]).toISOString();
    delete newObj.date;
    delete newObj.time;
    // console.log(newObj);

    try {
      dispatch(toggleLoading(true));
      const response = await axios.post('/scheduledclass/initiate', newObj);
      if (response.status === 201) {
        const newDataObj = { senderId: authUserInfo.id, receiverId: newObj.receiverId };
        await socket?.emit('update-notification-from-client', newDataObj);
        window.localStorage.removeItem('search');
        router.push('/user/dashboard');
      }
    } catch (error: unknown) {
      console.error(error);
      if ((error as TError)?.response?.data?.msg) {
        addToast((error as TError)?.response?.data?.msg || 'An error occurred', 'error');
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

  /**
   * LOADING GOOGLE PLACE API
   * =========================================================================================================
   */
  if (!isLoaded) {
    return <Loader />;
  }
  const onLoadHandler = (e:any) => {
    setAutocomplete(e);
  };

  /**
   * DISPLAY ALL SLOTS AVAILABLE
   * =========================================================================================================
   */
  const timeSlotDisplay = (offset: number, timeSlotList: SlotInterface[], slotLimit: number, additionalClasses: string) => {
    const slotItemList = [];
    // acceptedSCOU
    // console.log({ initializeSchedule_date: formatAsDate(initializeSchedule.date), acceptedSCOU: formatAsDate(acceptedSCOU[0].start)});
    // console.log(acceptedSCOU);

    // console.log(acceptedSCOU);
    for (let i = offset; i < slotLimit; i += 1) {
      const slotBooked = acceptedSCOU.find((sc) => {
        // @ts-ignore
        const startedDate = new Date(sc.start).toISOString().substring(0, 10);
        // console.log({date: initializeSchedule.date, iso: new Date(initializeSchedule.date).toISOString()});

        let slotTime = timeSlotList[i].slot;
        if (timeSlotList[i].ampm === TimeAMPMEnum.PM) {
          slotTime += 12;
        }
        // @ts-ignore
        if (initializeSchedule.date && formatAsDate(new Date(initializeSchedule.date).toISOString()) === startedDate && new Date(sc.start).getHours() === slotTime) {
          return sc;
        }
        return null;
      });
      let newItem: React.ReactElement | null = null;
      // console.log({slotBooked});
      // if (slotBooked) {
      //   console.log('===============BOOKED');
      // }

      if (slotBooked) {
        newItem = (
          <button type="button" key={timeSlotList[i].id} className="btn mb-2 btn-secondary" disabled>
            {`${timeSlotList[i].slotName} ${timeSlotList[i].ampm}`}
          </button>
        );
      } else {
        newItem = (
          <button
            type="button"
            key={timeSlotList[i].id}
            onClick={(sse) => selectSlotHandler(sse, timeSlotList[i].slot, timeSlotList[i].ampm)}
            className={timeSlotList[i].slot === selectedSlot && timeSlotList[i].ampm === selectedAmpm ? 'btn mb-2 btn-primary' : 'btn mb-2 btn-outline-primary'}
          >
            {`${timeSlotList[i].slotName} ${timeSlotList[i].ampm}`}
          </button>
        );
      }
      slotItemList.push(newItem);
    }

    return <div className={`time-slot d-flex w-full justify-content-md-between align-items-center flex-wrap ${additionalClasses}`}>{slotItemList}</div>;
  };

  const findSubject = (sId: number) => subjectList.find((s) => s.id === sId);
  const findClass = (ctId: number) => classtypeList.find((ct) => ct.id === ctId);

  return (
    <div className="SendRequest">
      <div className="row mb-3">
        <h1 className="h1">Send Request</h1>
      </div>
      <form onSubmit={scheduledClassSubmitHandler}>
        <div className="row mb-3">
          <div className="my-2 week-calendar col-md-12">
            {/* <Calendar onDateChange={dateChangeHandler} /> */}
            <label htmlFor="date">Date</label>
            <input
              type="date"
              ref={dateInputEl}
              name="date"
              id="date"
              max={maxDate}
              min={minDate}
              className="form-control"
              defaultValue={initializeSchedule.date}
              onChange={inputNumChangeHandler}
            />
          </div>
        </div>
        <div className="row mb-3">
          <div className="col-md-12">
            <label htmlFor="slot">Slot</label>
          </div>
          <div className="col-md-12 d-flex justify-content-between flex-md-column">
            {/* ROW 1 OF TIME SLOT  */}
            {timeSlotDisplay(0, slotList, slotList.length / 2, '')}
            {/* ROW 2 OF TIME SLOT  */}
            {timeSlotDisplay(slotList.length / 2, slotList, slotList.length, 'justify-content-end')}
          </div>
          {/* ROW 3 OF TIME SLOT  */}
          <div className="col-md-12">
            <button type="button" onClick={currentTimeSelecthandler} className={selectedNow ? 'btn mb-2 w-full btn-primary' : 'btn mb-2 w-full btn-outline-primary'}>
              Now
            </button>
          </div>
        </div>

        <div className="row mb-3">
          <div className="col-md-12">
            <label htmlFor="tutionplace">Tuition Style</label>
            <select name="tutionplace" id="tutionplace" className="form-control" onChange={tuitionStyleChangeHandler}>
              {tuitionStyle.map((ts) => (
                <option value={ts.value} key={ts.id}>
                  {ts.text}
                </option>
              ))}
            </select>
          </div>
        </div>
        {initializeSchedule.tutionplace === ETuitionStyle.SL && (
          <div className="row mb-3">
            <div className="col-md-12">
              <label htmlFor="tuitionlocation">Address</label>
              <Autocomplete onLoad={onLoadHandler} onPlaceChanged={placeChangedHandler} className="form-control p-0">
                <input
                  name="tuitionlocation"
                  id="tuitionlocation"
                  className="form-control"
                  defaultValue={initializeSchedule?.tuitionlocation}
                  onChange={inputChangeHandler}
                />
              </Autocomplete>
            </div>
          </div>
        )}

        <div className="row mb-3 ">
          <div className="col-md-12">
            <label htmlFor="desc">Note</label>
            <textarea name="desc" id="desc" className="form-control" rows={2} defaultValue={initializeSchedule.desc} onChange={inputChangeHandler} />
          </div>
        </div>
        <hr />
        <div className="row mb-3">
        </div>
        <div className="row mb-3 ">
          <div className="col-md-6">
            <p>Class: {findClass(initializeSchedule.ClassTypeId)?.name}</p>
          </div>
          <div className="col-md-6">
            <p>Subject: {findSubject(initializeSchedule.SubjectId)?.name}</p>
          </div>
        </div>
        <div className="row mb-3">
          <div className="col-md-12">
            <button type="submit" className="btn btn-primary w-fit">
              Submit Request
            </button>
            <button type="button" className="btn btn-danger w-fit">
              <Link href="/">Cancel</Link>
            </button>
          </div>
        </div>
      </form>
    </div>
  );
}

export default SendRequest;
