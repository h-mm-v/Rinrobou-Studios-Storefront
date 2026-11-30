
import React, { useState } from "react";
import "../admin-panel.css"

interface EditProp{
    value: string;
    onUpdate: (newInt: string) => void;
}

function EditableInput({value, onUpdate}: EditProp){
    const[isEditMode, setisEditMode] = useState(false);
    const [text, setText] = useState(value);
    return(
        <div >
            <span>
                <input
                    className="EditableInput"
                    type="text"
                    value={text}
                    readOnly={!isEditMode}
                    onClick={() => setisEditMode(true)}
                    onBlur={(event) => {setisEditMode(false); 
                        const newInt = event.target.value;
                        onUpdate(newInt);
                    }}
                    onChange={(event) => {
                        setText(event.target.value);
                    }}
                />
            </span>

        </div>
    );
}

export default EditableInput
