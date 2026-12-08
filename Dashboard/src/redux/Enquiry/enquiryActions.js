import { BACK_URI } from '../../config/keys';
import axios from 'axios';
import { ENQUIRIES_REQUEST, ENQUIRIES_SUCCESS, ENQUIRIES_FAIL } from './enquiryTypes';

export const getEnquiries = (formType) => async (dispatch, getState) => {
    try {    
        dispatch({ type: ENQUIRIES_REQUEST })
        const { data } = await axios.get(`${BACK_URI}/enquiry/?type=${formType}`);
        dispatch(
            {
                type: ENQUIRIES_SUCCESS,
                payload: data
            })
    } catch (error) {
        dispatch({
            type: ENQUIRIES_FAIL,
            payload:
                error.response && error.response.data.msg
                    ? error.response.data.msg
                    : error.msg,
        });
    }
}
