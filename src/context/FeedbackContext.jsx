import axios from "axios";
import { createContext, useEffect, useState } from "react";

const Store = createContext();

export const Rabuprovider = ({ children }) => {

    const [feedback, setFeedback] = useState([
        // {
        //     id: 1,
        //     text: "This is the sample text 1 from Context"
        // },
        // {
        //     id: 2,
        //     text: "This is the sample text 2 from Context"
        // },
        // {
        //     id: 3,
        //     text: "This is the sample text 3 from Context"
        // }
    ]);

    const [FeedbackEdit, setFeedbackEdit] = useState({
        item: {},
        edit: false
    });

    useEffect(() => {
        fetchFeedback();
    }, []);

    const deleteFeedback = async (id) => {

        try {
            await axios.delete(`https://6b1e59287933f61bef1bf811.mockapi.io/api/v1/feedbackreviews/${id}`)
            setFeedback(feedback.filter((item => item.id !== id)));
        } catch (error) {
            console.log(error);
        }


    }

    const addfeedback = async (newfeedback) => {

        try {
            const response = await axios.post("https://6b1e59287933f61bef1bf811.mockapi.io/api/v1/feedbackreviews", newfeedback, {
                headers: {
                    "Content-Type": "application/json"
                }
            });

            setFeedback([response.data, ...feedback]);
        } catch (error) {
            console.log(error);
        }

        // setFeedback([...feedback, newfeedback]);
    }

    const editFeedback = (item) => {
        setFeedbackEdit({
            item: item,
            edit: true
        })
    }

    const UpdateFeedback = async (id, updItem) => {

        try {
            const response = await axios.put(`https://6b1e59287933f61bef1bf811.mockapi.io/api/v1/feedbackreviews/${id}`, updItem, {
                headers: {
                    "Content-Type": "application/json"
                }
            });

            setFeedback(feedback.map((item) => (
                item.id === id ? { ...item, ...updItem } : item
            )))
        } catch (error) {``
            console.log(error);
        }


        setFeedbackEdit({
            item: {},
            edit: false
        })
    }


    const fetchFeedback = async () => {

        try {
            const response = await axios.get("https://6b1e59287933f61bef1bf811.mockapi.io/api/v1/feedbackreviews");
            setFeedback(response.data)

        } catch (error) {
            console.log(error);
        }


    }

    return (
        <Store.Provider value={{ feedback, FeedbackEdit, editFeedback, UpdateFeedback, deleteFeedback, addfeedback }}>
            {children}
        </Store.Provider>
    )

}

export default Store;