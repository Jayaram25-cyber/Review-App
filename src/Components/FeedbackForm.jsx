import { useEffect, useState } from "react";
import { v4 as uuidv4 } from 'uuid';
import Card from "./shared/Card"
import Button from "./shared/Button"
import { useContext } from "react";
import FeedbackContext from "../context/FeedbackContext"

const FeedbackForm = () => {

    const { addfeedback, FeedbackEdit, UpdateFeedback } = useContext(FeedbackContext);

    const [text, setText] = useState("");
    const [message, setMessage] = useState("");
    const [btnDisable, setbtndisable] = useState(true);

    const handleTextChange = (e) => {

        const TrimmedText = e.target.value.trimStart();

        let textError = "";

        if (TrimmedText.length > 0 && TrimmedText.length < 10) {
            textError = "Character must be atleast 10";
            setMessage(textError);
            setbtndisable(true)
        } else {
            setMessage("");
            setbtndisable(false)
        }

        setText(TrimmedText);
    }

    const handleSubmit = (e) => {
        e.preventDefault();

        const newFeedback = {
            text: text
        }

        if (FeedbackEdit.edit === true) {
            UpdateFeedback(FeedbackEdit.item.id, newFeedback)
        } else {
            addfeedback({id:uuidv4() ,...newFeedback});
        }

        setText("");

    }

    useEffect(() => {

        if (FeedbackEdit.edit == true) {
            setbtndisable(false);
            setText(FeedbackEdit.item.text);
        }
    },[FeedbackEdit]);

    return (
        <Card>
            <h3>Add your Reviews</h3>

            <form onSubmit={handleSubmit}>
                <div className="input-group">
                    <input
                        type="text"
                        placeholder="Enter your ideas"
                        value={text}
                        onChange={handleTextChange}
                    />
                    <Button version={"primary"} type={"submit"} isDisabled={btnDisable}>Send</Button>
                </div>

                <p className='message'>{message}</p>
            </form>
        </Card>
    )


}

export default FeedbackForm